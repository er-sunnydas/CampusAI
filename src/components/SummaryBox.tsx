type SummaryBoxProps = {
  summary: string;
};

export default function SummaryBox({
  summary,
}: SummaryBoxProps) {
  return (
    <div className="bg-zinc-900 p-6 rounded-lg mt-8">
      <h2 className="text-2xl font-bold mb-4">
        🤖 AI Summary
      </h2>

      <div className="bg-zinc-800 p-4 rounded-lg">
        <p>{summary}</p>
      </div>
    </div>
  );
}