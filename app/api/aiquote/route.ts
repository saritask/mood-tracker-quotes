import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a wise motivational quote generator." },
          { role: "user", content: `Write me a short motivational quote for someone who is feeling ${topic}.` },
        ],
        max_tokens: 60,
      }),
    });

    const data = await response.json();
    const aiQuote = data.choices?.[0]?.message?.content || "Stay positive!";

    return NextResponse.json({ quote: aiQuote });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch AI quote" }, { status: 500 });
  }
}
