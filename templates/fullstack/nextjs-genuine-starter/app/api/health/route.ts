export async function GET() {
  return Response.json({
    status: 'ok',
    framework: 'Next.js',
    router: 'app-router',
    runtime: 'WebContainer Node.js',
    timestamp: new Date().toISOString(),
  });
}
