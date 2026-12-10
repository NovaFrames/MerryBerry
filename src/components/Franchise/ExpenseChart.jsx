import React, { useMemo } from "react";
import { Pie } from "react-chartjs-2";
import "../../utils/chartSetup";

export default function ExpenseChart() {
  const pieData = useMemo(() => ({
    labels: ["Rent & Utilities", "Raw Materials", "Staff Salaries", "Marketing", "Maintenance", "Miscellaneous"],
    datasets: [
      {
        data: [20, 35, 25, 10, 5, 5],
        backgroundColor: [
          "#6366f1", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#06b6d4"
        ],
        borderWidth: 3,
        borderColor: "#ffffff",
        hoverBorderWidth: 4,
        hoverOffset: 8,
      },
    ],
  }), []);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { 
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 10,
          font: {
            family: 'Inter, sans-serif',
            size: 12
          },
          color: '#64748b'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#1e293b',
        bodyColor: '#475569',
        borderColor: '#e2e8f0',
        borderWidth: 1,
        cornerRadius: 12,
        callbacks: {
          label: function(context) {
            return `${context.label}: ${context.parsed}%`;
          }
        }
      }
    },
    cutout: '55%',
  };

  return (
    <div className="min-w-0 rounded-2xl border border-[#eadcc7] bg-[#fff9ef] p-4 sm:p-5">
      <h3 className="text-lg font-bold">Example expense mix</h3>
      <div className="relative mt-2 h-64 min-w-0 sm:h-72">
        <Pie data={pieData} options={options} role="img" aria-label="Example expense split by category" />
      </div>
    </div>
  );
}
