import { createServer, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { livePage, type LiveItem } from "./view/live.js";

/** The parts of a node:test event this reporter reads. */
type TestEvent = { type: string; data: { name?: string; nesting?: number; file?: string; skip?: unknown; todo?: unknown; details?: { duration_ms?: number; type?: string; error?: { message?: string; stack?: string; cause?: { message?: string; stack?: string } } } } };

/** A failure as text: the assertion's own message (node wraps it as the `cause` of "test failed"), cut to a size a panel can hold. */
function failureText(error: NonNullable<NonNullable<TestEvent["data"]["details"]>["error"]>): string {
  const inner = error.cause ?? error;
  return (inner.stack ?? inner.message ?? error.message ?? "failed").slice(0, 3000);
}

function shortFile(file: string | undefined): string {
  if (file === undefined) return "(no file)";
  const cwd = process.cwd() + "/";
  return file.startsWith(cwd) ? file.slice(cwd.length) : file;
}

/**
 * A node:test reporter that serves a live page while the run goes: `--test-reporter=skeleto-explorer/reporter`, next to the usual terminal reporter.
 * It yields only one line (the address); the terminal output stays the other reporter's. `SKELETO_LIVE=0` turns it off; `SKELETO_LIVE_PORT` chooses the port (default: a free one).
 * The server listens on 127.0.0.1 only and stops when the run ends; the page then keeps showing the last state.
 */
export default async function* reporter(source: AsyncIterable<TestEvent>): AsyncGenerator<string> {
  if (process.env.SKELETO_LIVE === "0") { for await (const _ of source) { /* drain */ } return; }
  const items: LiveItem[] = [];
  const clients = new Set<ServerResponse>();
  const stack: string[] = [];
  const gone = new Set<number>();
  let finished = false;
  const send = (res: ServerResponse, message: unknown): void => { res.write(`data: ${JSON.stringify(message)}\n\n`); };
  const publish = (item: LiveItem): void => { for (const res of clients) send(res, item); };

  const server = createServer((req, res) => {
    if (req.url === "/events") {
      res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-cache", connection: "keep-alive" });
      // A page that connects late gets everything so far first, so it never misses a box.
      for (const item of items) if (!gone.has(item.id)) send(res, item);
      if (finished) { send(res, { done: true }); res.end(); return; }
      clients.add(res);
      req.on("close", () => clients.delete(res));
      return;
    }
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(livePage());
  });
  const port = Number(process.env.SKELETO_LIVE_PORT ?? 0);
  await new Promise<void>((resolve, reject) => { server.once("error", reject); server.listen(Number.isInteger(port) ? port : 0, "127.0.0.1", resolve); });
  yield `Live tests: http://127.0.0.1:${(server.address() as AddressInfo).port}/\n`;

  // Events carry no id, so a box is found again by file and full name; the first one not yet finished wins (two tests may share a name).
  const find = (group: string, name: string, states: LiveItem["state"][]): LiveItem | undefined => items.find((i) => i.group === group && i.name === name && states.includes(i.state));
  const make = (group: string, name: string): LiveItem => { const item: LiveItem = { id: items.length, group, name, state: "queued" }; items.push(item); return item; };

  for await (const event of source) {
    const d = event.data;
    if (d === undefined || d.name === undefined) continue;
    const group = shortFile(d.file), nesting = d.nesting ?? 0;
    if (event.type === "test:enqueue" || event.type === "test:start") {
      stack.length = nesting;
      stack[nesting] = d.name;
      const name = stack.join(" > ");
      let item = find(group, name, ["queued"]) ?? find(group, name, ["running"]);
      if (item === undefined) item = make(group, name);
      if (event.type === "test:start") item.state = "running";
      publish(item);
    } else if (event.type === "test:pass" || event.type === "test:fail") {
      const name = [...stack.slice(0, nesting), d.name].join(" > ");
      const item = find(group, name, ["running"]) ?? find(group, name, ["queued"]) ?? make(group, name);
      // A suite is a group of tests, not a test: its box (made when it started) is taken away again.
      if (d.details?.type === "suite") { gone.add(item.id); for (const res of clients) send(res, { id: item.id, gone: true }); continue; }
      item.state = event.type === "test:fail" ? "fail" : d.skip !== undefined && d.skip !== false ? "skip" : d.todo !== undefined && d.todo !== false ? "todo" : "pass";
      item.durationMs = d.details?.duration_ms;
      if (d.details?.error !== undefined) item.message = failureText(d.details.error);
      publish(item);
    }
  }
  finished = true;
  for (const res of clients) { send(res, { done: true }); res.end(); }
  clients.clear();
  await new Promise<void>((resolve) => { server.close(() => resolve()); server.closeAllConnections(); });
}
