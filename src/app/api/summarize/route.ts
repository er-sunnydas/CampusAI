import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const { text } = await request.json();

        console.log("Received text length:", text?.length);

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return NextResponse.json(
                {
                    error: "GEMINI_API_KEY not found",
                },
                { status: 500 }
            );
        }

        const genAI = new GoogleGenerativeAI(apiKey);

        const model = genAI.getGenerativeModel({
            model: "gemini-2.0-flash",
        });

        const result = await model.generateContent(
            `Summarize these engineering notes:

${text}`
        );

        const summary = result.response.text();

        return NextResponse.json({
            summary,
        });
    } catch (error: any) {
        console.error("GEMINI ERROR:", error);

        return NextResponse.json(
            {
                error: error?.message || "Unknown Gemini error",
            },
            { status: 500 }
        );
    }
}