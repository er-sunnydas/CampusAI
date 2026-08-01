export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        Welcome to CampusAI
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-zinc-900 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-2">
            AI Chat
          </h2>
          <p>Ask questions from your engineering subjects.</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-2">
            Quiz Generator
          </h2>
          <p>Generate MCQs from your notes instantly.</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-2">
            Notes Summary
          </h2>
          <p>Convert lengthy notes into quick summaries.</p>
        </div>
      </div>
    </div>
  );
}