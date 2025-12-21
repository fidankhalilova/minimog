export async function GET(request: Request) {
  return new Response("Home API Route");
}

export async function POST(request: Request) {
  const data = await request.json();
  return new Response("You sent: " + JSON.stringify(data));
}
