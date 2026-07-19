export default function ChatbotSection() {
  return (
    <section className="max-w-6xl mx-auto mt-10 mb-20 px-6">

      <div className="bg-slate-900 border border-pink-500 rounded-2xl p-8">

        <h2 className="text-3xl font-bold text-pink-400">
          AI Chatbot
        </h2>

        <div className="mt-6 bg-slate-800 rounded-xl p-6">

          <p className="text-cyan-400">

            User:

          </p>

          <p className="mb-5">

            Why will my machine fail?

          </p>

          <p className="text-green-400">

            AI Assistant:

          </p>

          <p>

            Your machine has abnormal vibration and high
            temperature. This indicates possible bearing
            failure. Immediate inspection is recommended.

          </p>

        </div>

      </div>

    </section>
  );
}