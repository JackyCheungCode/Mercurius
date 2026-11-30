interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      return Response.json({
        status: 'ok',
        service: 'mercurius',
        runtime: 'cloudflare-workers',
      });
    }

    if (url.pathname.startsWith('/api/')) {
      return Response.json(
        { error: 'Not found', path: url.pathname },
        { status: 404 },
      );
    }

    return env.ASSETS.fetch(request);
  },
};

export default worker;
