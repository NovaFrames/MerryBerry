const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function ROITable({ models }) {
  return (
    <div role="region" aria-label="Illustrative financial comparison" tabIndex={0} className="overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#862b4c]">
      <table className="w-full min-w-max text-sm">
        <thead className="bg-[#fff3d8]">
          <tr>
            <th scope="col" className="px-4 py-3 text-left">Format</th>
            <th scope="col" className="px-4 py-3 text-right">Monthly sales</th>
            <th scope="col" className="px-4 py-3 text-right">Operating costs</th>
            <th scope="col" className="px-4 py-3 text-right">Net profit</th>
            <th scope="col" className="px-4 py-3 text-right">Profit margin</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#eadcc7]">
          {models.map((model) => (
            <tr key={model.key}>
              <th scope="row" className="px-4 py-3 text-left font-semibold">{model.name}</th>
              <td className="px-4 py-3 text-right">{money.format(model.avgMonthlySales)}</td>
              <td className="px-4 py-3 text-right">{money.format(model.expenses)}</td>
              <td className="px-4 py-3 text-right">{money.format(model.netProfit)}</td>
              <td className="px-4 py-3 text-right">{((model.netProfit / model.avgMonthlySales) * 100).toFixed(1)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
