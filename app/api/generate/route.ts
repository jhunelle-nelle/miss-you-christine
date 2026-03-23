import OpenAI from "openai";
import { NextResponse } from "next/server";

const apiKey = process.env.OPENAI_API_KEY;

const client = apiKey
    ? new OpenAI({
        apiKey,
    })
    : null;

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const prompt = `
You are a relationship expert.

Create a romantic apology for a girlfriend.

Details:
- Situation: ${body.situation}
- Tone: ${body.tone}
- Language: ${body.language}

Output format:

APOLOGY:
(write a sincere, emotional apology message)

GIFT IDEA:
(suggest 1 meaningful romantic gift)

HOW TO GIVE:
(explain how to give it in a sweet way)

Rules:
- sound real and human
- avoid cringe or toxic wording
- make it heartfelt but simple
`;

        if (!client) {
            return NextResponse.json({
                result: `APOLOGY:
Babe, I’m really sorry for what happened. I know I hurt you, and I hate knowing that I made you feel unimportant. You mean so much to me, and I should have treated your feelings with more care. I’m not saying sorry just to fix things quickly—I’m saying sorry because I truly know I was wrong, and I want to do better for you.

GIFT IDEA:
A handwritten letter with her favorite flowers and a small chocolate box.

HOW TO GIVE:
Give it to her in person, look her in the eyes, and hand her the flowers first before reading a short part of the letter. Keep it simple, sincere, and soft.`,
            });
        }

        const response = await client.responses.create({
            model: "gpt-5.4",
            input: prompt,
        });

        return NextResponse.json({
            result: response.output_text,
        });
    } catch (error: any) {
        return NextResponse.json({
            result: `APOLOGY:
Babe, I’m really sorry for what happened. I know I hurt you, and I want to be honest about that. You deserve sincerity, care, and better actions from me. I never want to make you feel unloved or unimportant, and I truly want to make this right.

GIFT IDEA:
A bouquet with a handwritten apology note.

HOW TO GIVE:
Surprise her in a calm moment, give the flowers gently, and say your apology in person with a soft tone and no excuses.`,
        });
    }
}