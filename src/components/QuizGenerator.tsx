"use client";

import { useState } from "react";

type QuizGeneratorProps = {
  pdfText: string;
};

export default function QuizGenerator({
  pdfText,
}: QuizGeneratorProps) {
  const [quiz, setQuiz] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const generateQuiz = async () => {
    if (!pdfText.trim()) {
      setQuiz([
        "Please upload a PDF first.",
      ]);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "/api/quiz",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            text: pdfText,
          }),
        }
      );

      const data =
        await response.json();

      if (data.questions) {
        setQuiz(data.questions);
      } else {
        setQuiz([
          "Failed to generate quiz.",
        ]);
      }
    } catch (error) {
      console.error(error);

      setQuiz([
        "Something went wrong.",
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-zinc-900 p-6 rounded-lg mt-8">
      <h2 className="text-2xl font-bold mb-4">
        📝 Quiz Generator
      </h2>

      <button
        onClick={generateQuiz}
        className="bg-green-600 px-6 py-3 rounded-lg hover:bg-green-700"
      >
        Generate Quiz
      </button>

      {loading && (
        <p className="mt-4">
          Generating quiz...
        </p>
      )}

      {quiz.length > 0 && (
        <div className="mt-6 bg-zinc-800 p-4 rounded-lg">
          {quiz.map(
            (question, index) => (
              <p
                key={index}
                className="mb-3"
              >
                {index + 1}. {question}
              </p>
            )
          )}
        </div>
      )}
    </div>
  );
}