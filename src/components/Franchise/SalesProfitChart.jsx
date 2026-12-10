import React, { useMemo } from "react";
import { Line } from "react-chartjs-2";
import "../../utils/chartSetup";

export default function SalesProfitChart() {
  const lineData = useMemo(() => {
    const sales = [600000, 700000, 800000, 900000, 1000000, 1100000, 1200000];
    const fixedExpenses = 162500;
    const netProfit = sales.map((s) => Math.round(s * 0.45 - fixedExpenses));
    const profitMargins = sales.map((s, i) => ((netProfit[i] / s) * 100).toFixed(1));

    return {
      labels: sales.map((s) => `₹${(s / 100000).toFixed(1)}L`),
      datasets: [
        {
          label: "Monthly Sales",
          data: sales,
          borderColor: "#6366f1",
          backgroundColor: "rgba(99,102,241,0.08)",
          tension: 0.4,
          yAxisID: 'y',
          pointBackgroundColor: "#6366f1",
          pointBorderColor: "#ffffff",
          pointBorderWidth: 2,
          pointRadius: 6,
          pointHoverRadius: 8,
        },
        {
          label: "Net Profit",
          data: netProfit,
          borderColor: "#10b981",
          backgroundColor: "transparent",
          tension: 0.4,
          borderDash: [5, 5],
          yAxisID: 'y',
          pointBackgroundColor: "#10b981",
          pointBorderColor: "#ffffff",
          pointBorderWidth: 2,
          pointRadius: 6,
          pointHoverRadius: 8,
        },
        {
          label: "Profit Margin %",
          data: profitMargins,
          borderColor: "#f59e0b",
          backgroundColor: "transparent",
          tension: 0.4,
          yAxisID: 'y1',
          pointBackgroundColor: "#f59e0b",
          pointBorderColor: "#ffffff",
          pointBorderWidth: 2,
          pointRadius: 6,
          pointHoverRadius: 8,
        }
      ],
    };
  }, []);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 10,
          font: {
            family: 'Inter, sans-serif'
          }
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
          label: function (context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.dataset.label.includes('%')) {
              label += context.parsed.y + '%';
            } else {
              label += '₹' + context.parsed.y.toLocaleString();
            }
            return label;
          }
        }
      }
    },
    scales: {
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        title: {
          display: true,
          text: 'Amount (₹)',
          color: '#64748b',
          font: {
            family: 'Inter, sans-serif'
          }
        },
        grid: {
          color: 'rgba(100, 116, 139, 0.1)',
        },
        ticks: {
          color: '#64748b',
          callback: function (value) {
            return '₹' + (value / 100000).toFixed(0) + 'L';
          }
        },
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        title: {
          display: true,
          text: 'Profit Margin %',
          color: '#64748b',
          font: {
            family: 'Inter, sans-serif'
          }
        },
        grid: {
          drawOnChartArea: false,
        },
        ticks: {
          color: '#64748b',
          callback: function (value) {
            return value + '%';
          }
        },
      },
      x: {
        grid: {
          color: 'rgba(100, 116, 139, 0.1)',
        },
        ticks: {
          color: '#64748b',
        }
      },
    },
  };

  return (
    <div className="min-w-0 rounded-2xl border border-[#eadcc7] bg-[#fff9ef] p-4 sm:p-5">
      <h3 className="text-lg font-bold">Example sales and profit</h3>
      <div className="relative mt-2 h-64 min-w-0 sm:h-72">
        <Line data={lineData} options={options} role="img" aria-label="Example monthly sales, net profit and profit margin" />
      </div>
    </div>
  );
}
