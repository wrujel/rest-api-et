// First import so every module below sees a populated `process.env`.
import "dotenv/config";

import { createApp } from "./app";
import { connectDatabase } from "./db/connection";

const PORT = Number(process.env.PORT) || 8080;

const app = createApp();

connectDatabase();

const server = app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});

// The host's proxy keeps idle connections open and reuses them. Node closes
// them after 5 seconds by default, so a request sent at that very moment is
// lost and the visitor sees a server error. Stay open longer than the proxy
// does; headersTimeout has to be the larger of the two.
server.keepAliveTimeout = 120_000;
server.headersTimeout = 125_000;

export default app;
