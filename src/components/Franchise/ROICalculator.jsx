import { useState } from "react";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function ROICalculator() {
  const [investment, setInvestment] = useState("700000");
  const [annualRate, setAnnualRate] = useState(45);

  const amount = Math.max(0, Number(investment));
  const hasInvestment = Number.isFinite(amount) && amount > 0;
  const monthlyReturn = hasInvestment ? (amount * annualRate) / 1200 : 0;
  const payback = monthlyReturn > 0 ? Math.ceil(amount / monthlyReturn) : null;

  return (
    <div className="grid gap-5 rounded-3xl border border-[#eadcc7] bg-white p-5 sm:grid-cols-2 sm:p-7 lg:gap-9">
      <div className="min-w-0 space-y-5">
        <label className="block text-sm font-semibold">
          Total investment (₹)
          <input
            type="number"
            min="0"
            inputMode="numeric"
            value={investment}
            onChange={(event) => setInvestment(event.target.value)}
            className="mt-1 block min-h-11 w-full rounded-xl border border-[#dfceb7] px-3 py-2 text-base font-normal focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#9a421f]"
          />
        </label>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
            <label htmlFor="franchise-annual-rate">Assumed annual return</label>
            <span className="text-base text-[#954421]">{annualRate}%</span>
          </div>
          <input
            id="franchise-annual-rate"
            type="range"
            min="5"
            max="50"
            value={annualRate}
            onChange={(event) => setAnnualRate(Number(event.target.value))}
            className="mt-2 w-full accent-[#954421] focus-visible:outline-2 focus-visible:outline-offset-3"
          />
          <div aria-hidden="true" className="flex justify-between text-xs text-[#634735]">
            <span>5%</span><span>50%</span>
          </div>
        </div>
      </div>
      <dl aria-live="polite" className="grid min-w-0 gap-3 rounded-2xl bg-[#fff3d8] p-4 sm:p-5">
        <div>
          <dt className="text-sm text-[#634735]">Estimated monthly return</dt>
          <dd className="mt-0.5 break-words text-2xl font-bold text-[#73321b]">{hasInvestment ? currency.format(monthlyReturn) : "—"}</dd>
        </div>
        <div>
          <dt className="text-sm text-[#634735]">Estimated payback</dt>
          <dd className="mt-0.5 text-xl font-bold text-[#73321b]">{payback === null ? "—" : `${payback} months`}</dd>
        </div>
      </dl>
    </div>
  );
}
