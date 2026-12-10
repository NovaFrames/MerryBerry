import { useState } from "react";
import { ChevronDown } from "lucide-react";
import ROITable from "./ROITable";
import ROICalculator from "./ROICalculator";
import ExpenseChart from "./ExpenseChart";
import SalesProfitChart from "./SalesProfitChart";

export default function ROISection({ models }) {
  const [showExamples, setShowExamples] = useState(false);

  return (
    <section aria-labelledby="investment-heading" className="bg-[#fbeaf0] py-9 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="investment-heading" className="text-3xl font-extrabold tracking-tight sm:text-4xl">Estimate your investment returns</h2>
        <p className="mb-5 mt-2 max-w-2xl leading-relaxed text-[#634735]">
          Explore a scenario using your own assumptions. Actual results vary with location, sales and operating costs.
        </p>
        <ROICalculator />
        <details
          className="group mt-4 rounded-2xl border border-[#ead2dd] bg-white"
          onToggle={(event) => setShowExamples(event.currentTarget.open)}
        >
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#862b4c] [&::-webkit-details-marker]:hidden">
            View illustrative sales and cost figures
            <ChevronDown size={20} aria-hidden="true" className="shrink-0 group-open:rotate-180" />
          </summary>
          {showExamples && (
            <div className="min-w-0 border-t border-[#ead2dd]">
              <ROITable models={models} />
              <div className="grid min-w-0 grid-cols-1 gap-3 p-3 lg:grid-cols-2">
                <ExpenseChart />
                <SalesProfitChart />
              </div>
            </div>
          )}
        </details>
      </div>
    </section>
  );
}
