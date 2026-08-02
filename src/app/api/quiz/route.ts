import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text) {
      return NextResponse.json(
        {
          error: "No text provided",
        },
        { status: 400 }
      );
    }

    const questions = [
      "What is the main topic discussed in the notes?",
      "Explain one important concept from the notes.",
      "What are the key points mentioned?",
      "Give one practical application from the notes.",
      "Summarize the notes in your own words."
    ];

    return NextResponse.json({
      questions,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to generate quiz",
      },
      { status: 500 }
    );
  }
}