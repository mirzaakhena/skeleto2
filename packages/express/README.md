# skeleto-express

The HTTP edge of an application built on Skeleto, kept outside the core (the core knows nothing about HTTP). Private for now: installed by `skills/skeleto/scripts/install.sh`.

`mount(router, route)` mounts one route that calls one use case, answers its Response as JSON with 200, and turns a business error into a status by its `kind`: `validation` 400, `not_found` 404, `conflict` 409, `tech_debt` 501, anything else 500 (override per route with `status`). The shape of the error body is still an open question each controller carries as TechDebt. The controller of an area is a plain function, `src/controller/<area>.ts`, with no Skeleto marker; see `example/` for a running one, and `docs/konsep/controller.md` for the rules.
