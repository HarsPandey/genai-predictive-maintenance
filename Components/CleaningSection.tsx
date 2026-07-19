export default function CleaningSection() {
  return (
    <section className="max-w-6xl mx-auto mt-10 px-6">
      <div className="bg-slate-900 border border-blue-500 rounded-2xl p-8">

        <h2 className="text-3xl font-bold text-blue-400">
          Data Cleaning
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mt-6">

          <div className="bg-slate-800 rounded-xl p-5">
            <h3 className="font-semibold text-lg">
              Missing Values
            </h3>

            <p className="text-gray-400 mt-2">
              Detect and remove missing values.
            </p>
          </div>

          <div className="bg-slate-800 rounded-xl p-5">
            <h3 className="font-semibold text-lg">
              Duplicate Records
            </h3>

            <p className="text-gray-400 mt-2">
              Remove duplicate machine records.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}