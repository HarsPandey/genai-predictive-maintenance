export default function ValidationSection() {
  return (
    <section className="max-w-6xl mx-auto mt-10 px-6">
      <div className="bg-slate-900 rounded-2xl p-8 border border-green-500">

        <h2 className="text-3xl font-bold text-green-400">
          Data Validation
        </h2>

        <div className="mt-6 space-y-3">

          <div className="flex justify-between">
            <span>CSV Format</span>
            <span className="text-green-400">✔ Valid</span>
          </div>

          <div className="flex justify-between">
            <span>Required Columns</span>
            <span className="text-green-400">✔ Checked</span>
          </div>

          <div className="flex justify-between">
            <span>Missing Values</span>
            <span className="text-yellow-400">Checking...</span>
          </div>

          <div className="flex justify-between">
            <span>Duplicate Rows</span>
            <span className="text-yellow-400">Checking...</span>
          </div>

        </div>

      </div>
    </section>
  );
}