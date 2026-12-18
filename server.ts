/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Local dev / Node entry point. The implementation lives inside api/ so that
// Vercel's function builder can bundle it together with the API routes.
import app from "./api/server";

export { app };
export { startServer } from "./api/server";
export default app;
