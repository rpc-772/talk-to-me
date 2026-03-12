import { NextResponse } from "next/server";

export const runtime = "edge";

export async function POST(req: Request) {
  try {
    const { query, conversation_id } = (await req.json()) as {
      query: string;
      conversation_id?: string;
    };

    if (!query || typeof query !== "string") {
      return NextResponse.json({ error: "query is required" }, { status: 400 });
    }

    const apiKey = process.env.DIFY_API_KEY;
    const apiUrl = process.env.DIFY_API_URL;

    if (!apiKey || !apiUrl) {
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    // 构建请求体，仅在有 conversation_id 时才传入
    const requestBody: Record<string, unknown> = {
      inputs: {},
      query,
      response_mode: "streaming",
      user: "visitor_pm",
    };
    if (conversation_id) {
      requestBody.conversation_id = conversation_id;
    }

    const response = await fetch(`${apiUrl}/chat-messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Dify API error:", response.status, errorText);
      return NextResponse.json(
        { error: "AI 服务暂时不可用", detail: errorText },
        { status: response.status }
      );
    }

    return new Response(response.body, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error: unknown) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Gateway Error" }, { status: 500 });
  }
}
