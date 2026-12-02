import { Node, SyntaxKind } from "ts-morph";
import type { SourceFile, TypeNode } from "ts-morph";
import type { App, Contract, Shape } from "./type.js";

/** What the reader needs to know to say what a type name stands for; the judging is `check/contract.ts`. */
type Index = { aliases: Map<string, { file: string; source: SourceFile; node: TypeNode }>; classes: Set<string>; kinds: Map<string, "entity" | "gateway" | "value"> };

/** The `<UseCase>Request` and `<UseCase>Response` type aliases of each use case, found next to it in its file (the naming of docs/teknis/komponen.md), as the shape they are written in. */
export function readContracts(files: { path: string; file: SourceFile }[], app: App): Contract[] {
  const index: Index = { aliases: new Map(), classes: new Set(), kinds: new Map() };
  for (const { path, file } of files) {
    for (const alias of file.getTypeAliases()) {
      const node = alias.getTypeNode();
      if (node !== undefined && !index.aliases.has(alias.getName())) index.aliases.set(alias.getName(), { file: path, source: file, node });
    }
    for (const declared of file.getClasses()) if (declared.getName() !== undefined) index.classes.add(declared.getName() ?? "");
  }
  for (const entity of app.entities) index.kinds.set(entity.name, "entity");
  for (const gateway of app.gateways) index.kinds.set(gateway.returns, "gateway");
  for (const named of [...app.states, ...app.valueTypes]) index.kinds.set(named.name, "value");
  const contracts: Contract[] = [];
  for (const useCase of app.useCases) {
    const file = files.find((candidate) => candidate.path === useCase.file)?.file;
    const base = useCase.name.replace(/^impl/, "");
    for (const role of ["Request", "Response"] as const) {
      const alias = file?.getTypeAlias(`${base}${role}`);
      const node = alias?.getTypeNode();
      if (alias === undefined || node === undefined) continue;
      contracts.push({ useCase: useCase.name, name: alias.getName(), role, file: useCase.file, line: alias.getStartLineNumber(), shape: shapeOf(node, index, new Set([alias.getName()])) });
    }
  }
  return contracts;
}

function shapeOf(node: TypeNode, index: Index, open: Set<string>): Shape {
  const line = node.getStartLineNumber();
  const text = node.getText();
  const more = (child: TypeNode): Shape => shapeOf(child, index, open);
  if (Node.isParenthesizedTypeNode(node)) return more(node.getTypeNode());
  if (Node.isTypeOperatorTypeNode(node)) return more(node.getTypeNode());
  if (Node.isArrayTypeNode(node)) return { kind: "list", line, item: more(node.getElementTypeNode()) };
  if (Node.isTupleTypeNode(node)) return { kind: "list", line, item: { kind: "either", line, members: node.getElements().map((element) => more(element as TypeNode)) } };
  if (Node.isUnionTypeNode(node) || Node.isIntersectionTypeNode(node)) return { kind: "either", line, members: node.getTypeNodes().map(more) };
  if (Node.isFunctionTypeNode(node) || Node.isConstructorTypeNode(node)) return { kind: "function", line };
  if (Node.isLiteralTypeNode(node) || Node.isTemplateLiteralTypeNode(node)) return { kind: "plain", line, text };
  if (Node.isTypeLiteral(node)) {
    const fields: Extract<Shape, { kind: "object" }>["fields"] = [];
    for (const member of node.getMembers()) {
      const at = member.getStartLineNumber();
      if (Node.isPropertySignature(member)) fields.push({ name: member.getName(), line: at, shape: member.getTypeNode() === undefined ? { kind: "other", line: at, text: "?" } : more(member.getTypeNodeOrThrow()) });
      else if (Node.isIndexSignatureDeclaration(member)) fields.push({ name: "[index]", line: at, shape: more(member.getReturnTypeNodeOrThrow()) });
      else fields.push({ name: Node.isMethodSignature(member) ? member.getName() : "(call)", line: at, shape: { kind: "function", line: at } });
    }
    return { kind: "object", line, fields };
  }
  if (Node.isTypeReference(node)) {
    const name = node.getTypeName().getText();
    const args = node.getTypeArguments();
    if ((name === "Array" || name === "ReadonlyArray") && args.length === 1) return { kind: "list", line, item: more(args[0] as TypeNode) };
    if (name === "Record" && args.length === 2) return { kind: "object", line, fields: [{ name: "[index]", line, shape: more(args[1] as TypeNode) }] };
    const kind = index.kinds.get(name);
    const alias = index.aliases.get(name);
    if (kind === undefined && alias !== undefined && args.length === 0 && !index.classes.has(name)) {
      if (open.has(name)) return { kind: "name", line, name, declared: "recursive" };
      return { kind: "alias", line, name, file: alias.file, shape: shapeOf(alias.node, index, new Set([...open, name])) };
    }
    const declared = kind ?? (index.classes.has(name) ? "class" : "unknown");
    return { kind: "name", line, name, declared };
  }
  const keyword = ["string", "number", "boolean", "null", "undefined", "never", "void"];
  return keyword.includes(text) ? { kind: "plain", line, text } : { kind: "other", line, text };
}
