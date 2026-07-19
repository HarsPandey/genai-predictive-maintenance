export default function ReportSection() {
  return (
    <section className="max-w-6xl mx-auto mt-10 px-6">

      <div className="bg-slate-900 border border-green-500 rounded-2xl p-8">

        <h2 className="text-3xl font-bold text-green-400">
          AI Maintenance Report
        </h2>

        <ul className="space-y-4 mt-6 text-gray-300">

          <li>Machine Health : Critical</li>

          <li>Failure Probability : 92%</li>

          <li>Root Cause : Bearing Wear</li>

          <li>Priority : High</li>

          <li>Maintenance Time : Within 24 Hours</li>

        </ul>

      </div>

    </section>
  );
}