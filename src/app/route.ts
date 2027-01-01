import { forwardToWorker } from "@/lib/cloudflare";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return forwardToWorker(request);
}

export async function POST(request: Request) {
  return forwardToWorker(request);
}

export async function PUT(request: Request) {
  return forwardToWorker(request);
}

export async function PATCH(request: Request) {
  return forwardToWorker(request);
}

export async function DELETE(request: Request) {
  return forwardToWorker(request);
}

export async function OPTIONS(request: Request) {
  return forwardToWorker(request);
}

export async function HEAD(request: Request) {
  return forwardToWorker(request);
}
