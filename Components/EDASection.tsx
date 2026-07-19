export default function EDASection() {
  return (
    <section className="max-w-6xl mx-auto mt-10 px-6">

      <div className="bg-slate-900 border border-purple-500 rounded-2xl p-8">

        <h2 className="text-3xl font-bold text-purple-400">
          EDA & Visualization
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mt-8">

          <div className="bg-slate-800 h-72 rounded-xl flex items-center justify-center">
            Dataset Preview
          </div>

          <div className="bg-slate-800 h-72 rounded-xl flex items-center justify-center">
            Correlation Heatmap
          </div>

          <div className="bg-slate-800 h-72 rounded-xl flex items-center justify-center">
            Failure Distribution
          </div>

          <div className="bg-slate-800 h-72 rounded-xl flex items-center justify-center">
            Feature Analysis
          </div>

        </div>

      </div>

    </section>
  );
}