export default function Hero() {
    return (
        <section className="min-h-[80vh] flex flex-col justify-center items-center text-center">
            <h1 className="text-6xl md:text-7xl font-bold mb-6">
                Your Personal
                <span className="text-blue-500"> AI Study Assistant</span>
            </h1>

            <p className="text-xl text-gray-400 max-w-2xl mb-8">
                Upload notes, generate quizzes, summarize PDFs and
                chat with AI to master engineering subjects faster.
            </p>

            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
                Get Started
            </button>
        </section>
    );
}