# Type-Safe API Client

## Task

Work in `src/index.ts`. Models live in `src/models.ts`; the in-memory server, `buildUrl`, `decodePayload` and `ApiError` live in `src/transport.ts`. No network or API key is needed.

1. In `Endpoint`, replace each `unknown` response: `'/users'` → `User[]`, `'/users/:id'` → `User`, `'/posts'` → `Post[]`.
2. `isSuccess(response)` returns `true` for `status: 'success'` and narrows the union.
3. `apiGet(endpoint, params?, transport?)` builds the URL, calls the transport (default `localTransport`), decodes the payload and returns `{ status: 'success', data }`. It never rejects: an `ApiError` becomes `{ status: 'error', error: message, code }`, any other `Error` gets code `500`, a thrown non-Error value gets `error: 'Request failed'` and code `500`. Invalid payloads come out of `decodePayload` as code `502`.
4. Unknown endpoints, a missing id for `'/users/:id'`, and wrong filter types must not compile.

Everything runs in StackBlitz: TypeScript and the tests rerun every time you save a file.
