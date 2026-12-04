import type { Request, RequestHandler, Response, Router } from "express";
import { newContext, type ActionHandler, type Context } from "skeleto";

export type Method = "get" | "post" | "put" | "patch" | "delete";

/** HTTP status per kind of business error; a kind not listed here answers 500. */
export type StatusMap = Readonly<Record<string, number>>;

/** CTL-3: validation is the caller's input, not_found and conflict are the state of the business, tech_debt is "not available yet". */
export const DEFAULT_STATUS: StatusMap = Object.freeze({ validation: 400, not_found: 404, conflict: 409, tech_debt: 501 });

export type Route<REQUEST, RESPONSE> = {
  method: Method;
  path: string;
  /** Taken from the container once, at startup (CTL-5), and passed in as a plain function. */
  useCase: ActionHandler<REQUEST, RESPONSE>;
  /** Builds the Request from the HTTP request: the controller checks the shape of the input (CTL-2), the business rules stay in the entity. */
  request: (http: Request) => REQUEST;
  /** Builds the context of the call; the default is `newContext()`. */
  context?: (http: Request) => Context;
  /** Overrides, per route, the status of a kind of business error. */
  status?: StatusMap;
};

/** The status a thrown value answers with. The package does not import the application's error class: it reads only the `kind` field. */
export function statusOf(error: unknown, overrides: StatusMap = {}): number {
  const kind = typeof error === "object" && error !== null ? (error as { kind?: unknown }).kind : undefined;
  if (typeof kind !== "string") return 500;
  return overrides[kind] ?? DEFAULT_STATUS[kind] ?? 500;
}

/** Mounts one route that calls one use case and answers its Response as JSON. The shape of the error body is an open question the controller carries as TechDebt. */
export function mount<REQUEST, RESPONSE>(router: Router, route: Route<REQUEST, RESPONSE>): void {
  const handler: RequestHandler = async (http: Request, res: Response) => {
    try {
      const request = route.request(http);
      const response = await route.useCase(route.context ? route.context(http) : newContext(), request);
      res.status(200).json(response);
    } catch (error) {
      res.status(statusOf(error, route.status)).json({ message: error instanceof Error ? error.message : String(error) });
    }
  };
  router[route.method](route.path, handler);
}
