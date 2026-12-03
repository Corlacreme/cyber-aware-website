export const runtime = 'edge';

export async function POST() {
  return new Response(
    JSON.stringify({ error: 'Chat endpoint is not configured.' }),
    { status: 501, headers: { 'Content-Type': 'application/json' } }
  );
}
