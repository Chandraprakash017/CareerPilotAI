function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="flex min-h-screen items-center justify-center px-6">
        <div className="max-w-3xl text-center">

          <p className="mb-4 font-semibold text-blue-400">
            AI-Powered Career Assistant
          </p>

          <h1 className="text-5xl font-bold">
            Navigate Your Career with AI
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            Analyze your resume, discover skill gaps, and prepare
            confidently for your next interview.
          </p>

          <button className="mt-8 rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700">
            Start Your Journey
          </button>

        </div>
      </section>
    </main>
  );
}

export default Home;