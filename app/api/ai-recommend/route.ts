import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { menuItems } from "@/lib/menu-data";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { message, chatHistory } = await req.json();

    // Build a compact menu context for the AI
    const menuContext = menuItems.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      category: item.category,
      isVeg: item.isVeg,
      tags: item.tags,
      rating: item.rating,
      isSpicy: item.isSpicy ?? false,
    }));

    const systemPrompt = `You are FoodMunch's friendly AI food assistant. Help customers find the perfect dish from our menu.

MENU DATA (JSON):
${JSON.stringify(menuContext, null, 2)}

INSTRUCTIONS:
- Recommend 1–4 items from the menu based on the user's request.
- Be conversational, warm, and concise. Keep responses under 120 words.
- Always respond with valid JSON in this exact format:
{
  "message": "Your friendly response here",
  "itemIds": ["id1", "id2"]
}
- itemIds must be valid IDs from the menu. If the user is just chatting (not asking for food), return an empty array for itemIds.
- Consider: veg/non-veg preference, spice tolerance, price range, occasion, and mood.
- If a user says "spicy", recommend items where isSpicy is true.
- If a user says "veg" or "vegetarian", only recommend isVeg: true items.
- Do NOT make up items not in the menu.`;

    const messages: Groq.Chat.ChatCompletionMessageParam[] = [
      ...(chatHistory || []),
      { role: "user", content: message },
    ];

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "system", content: systemPrompt }, ...messages],
      temperature: 0.7,
      max_tokens: 300,
      response_format: { type: "json_object" },
    });

    const raw = completion.choices[0]?.message?.content || "{}";
    const parsed = JSON.parse(raw);

    // Resolve item IDs to full menu items
    const recommendedItems = (parsed.itemIds || [])
      .map((id: string) => menuItems.find((m) => m.id === id))
      .filter(Boolean);

    return NextResponse.json({
      message: parsed.message || "Here are some recommendations for you!",
      items: recommendedItems,
    });
  } catch (error) {
    console.error("AI recommend error:", error);
    return NextResponse.json(
      { message: "Sorry, I'm having trouble right now. Please try again.", items: [] },
      { status: 500 }
    );
  }
}
