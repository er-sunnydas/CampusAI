"use client";

import { useState } from "react";
import PDFUploader from "@/components/PDFUploader";
import SummaryBox from "@/components/SummaryBox";
import FeatureCard from "@/components/FeatureCard";
import ChatBox from "@/components/ChatBox";
import QuizGenerator from "@/components/QuizGenerator";

export default function DashboardPage() {
  const [summary, setSummary] = useState(
    "Upload a PDF and click Summarize."
  );

  const [pdfText, setPdfText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    if (!pdfText.trim()) {
      setSummary("Please upload a PDF first.");
      return;
    }

    setLoading(true);

    try {
      const shortSummary =
        pdfText.length > 1000
          ? pdfText.substring(0, 1000) + "..."
          : pdfText;

      setSummary(shortSummary);
    } catch (error) {
      console.error(error);
      setSummary("Failed to generate summary.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        Welcome to CampusAI
      </h1>

      <PDFUploader
        onSummarize={handleSummarize}
        onTextExtracted={setPdfText}
      />

      {loading && (
        <div className="bg-blue-900 p-4 rounded-lg mb-6">
          Generating Summary...
        </div>
      )}

      <SummaryBox summary={summary} />

      {pdfText && (
        <div className="bg-zinc-900 p-6 rounded-lg mt-8">
          <h2 className="text-2xl font-bold mb-4">
            📖 Extracted Text
          </h2>

          <div className="bg-zinc-800 p-4 rounded-lg max-h-96 overflow-auto">
            <p className="whitespace-pre-wrap">
              {pdfText}
            </p>
          </div>
        </div>
      )}

      <ChatBox pdfText={pdfText} />

      <QuizGenerator pdfText={pdfText} />

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <FeatureCard
          title="🤖 AI Chat Assistant"
          description="Ask engineering questions instantly."
        />

        <FeatureCard
          title="📝 Quiz Generator"
          description="Generate MCQs from notes."
        />

        <FeatureCard
          title="📚 Notes Summarizer"
          description="Create short summaries."
        />

        <FeatureCard
          title="📊 Progress Tracker"
          description="Track your learning."
        />
      </div>
    </div>
  );
}