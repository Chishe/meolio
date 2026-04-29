import Anthropic from "@anthropic-ai/sdk";

export async function POST(req: Request) {
  const body = await req.json();

  const client = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY!,
  });

  const res = await client.messages.create({
    model: "claude-3-haiku-20240307",
    max_tokens: 500,
    messages: [{ role: "user", content: body.prompt }],
  });

  return Response.json(res);
}
