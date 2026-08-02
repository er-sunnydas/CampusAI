"use client";

import { useState } from "react";

type PDFUploaderProps = {
  onSummarize: () => void;
  onTextExtracted: (text: string) => void;
};

export default function PDFUploader({
  onSummarize,
  onTextExtracted,
}: PDFUploaderProps) {
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [error, setError] = useState("");

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      return;
    }

    setError("");
    setFileName(file.name);

    const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
    setFileSize(`${sizeMB} MB`);

    onTextExtracted(
      `This is sample extracted text from ${file.name}.
      
Data Structures
Algorithms
Operating Systems
Computer Networks`
    );
  };

  return (
    <div className="bg-zinc-900 p-6 rounded-lg mb-8">
      <h2 className="text-2xl font-bold mb-4">
        📄 Upload Notes
      </h2>

      <input
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
        className="w-full border border-zinc-700 p-3 rounded-lg"
      />

      <button
        onClick={onSummarize}
        className="mt-4 bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-700"
      >
        Summarize
      </button>

      {error && (
        <p className="mt-4 text-red-400">
          {error}
        </p>
      )}

      {fileName && (
        <div className="mt-4">
          <p className="text-green-400">
            File: {fileName}
          </p>

          <p className="text-blue-400">
            Size: {fileSize}
          </p>
        </div>
      )}
    </div>
  );
}