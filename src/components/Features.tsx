export default function Features() {
  return (
    <section className="py-20 px-10">
      <h2 className="text-4xl font-bold text-center mb-12">
        Features
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="p-6 border rounded-xl">
          <h3 className="text-2xl font-semibold mb-2">AI Chat</h3>
          <p>Ask questions from your subjects instantly.</p>
        </div>

        <div className="p-6 border rounded-xl">
          <h3 className="text-2xl font-semibold mb-2">Quiz Generator</h3>
          <p>Generate MCQs automatically.</p>
        </div>

        <div className="p-6 border rounded-xl">
          <h3 className="text-2xl font-semibold mb-2">Notes Summary</h3>
          <p>Convert long notes into quick summaries.</p>
        </div>
      </div>
    </section>
  );
}