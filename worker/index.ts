import handler from "vinext/server/fetch-handler";

// Rate limits key on x-real-ip / x-forwarded-for, which a client can set. Overwrite both with the
// address Cloudflare verified.
export default {
  fetch(request: Request, env: unknown, ctx: unknown) {
    const headers = new Headers(request.headers);
    const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
    headers.set("x-real-ip", ip);
    headers.set("x-forwarded-for", ip);
    return (handler as { fetch(r: Request, e: unknown, c: unknown): Promise<Response> }).fetch(new Request(request, { headers }), env, ctx);
  },
};
