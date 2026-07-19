export default function PredictionSection() {
  return (
    <section className="max-w-6xl mx-auto mt-10 px-6">

      <div className="bg-slate-900 border border-red-500 rounded-2xl p-8">

        <h2 className="text-3xl font-bold text-red-400">
          Machine Learning Prediction
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mt-8">

          <div className="bg-slate-800 rounded-xl p-6 text-center">
            <h3 className="text-gray-400">Accuracy</h3>
            <p className="text-4xl font-bold text-green-400 mt-3">
              96%
            </p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 text-center">
            <h3 className="text-gray-400">
              Failure Probability
            </h3>

            <p className="text-4xl font-bold text-red-400 mt-3">
              92%
            </p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 text-center">
            <h3 className="text-gray-400">
              Machine Health
            </h3>

            <p className="text-4xl font-bold text-yellow-400 mt-3">
              Critical
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}