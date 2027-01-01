import { getCloudflareContext } from "@opennextjs/cloudflare";
import worker from "@/backend/index.js";

export async function forwardToWorker(request: Request): Promise<Response> {
  const { env, ctx } = await getCloudflareContext({ async: true });
  return worker.fetch(request, env, ctx);
}
