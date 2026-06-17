import { useEffect, useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { dashboardService } from '../../services/dashboard.service';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ToursPieChart() {
  const [chartData, setChartData] = useState({
    labels: ['Publicados', 'Borradores'],
    datasets: [
      {
        data: [0, 0],
        backgroundColor: ['#22C55E', '#E2E8F0'],
        borderWidth: 0,
      },
    ],
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const response = await dashboardService.getKpis();
      const { activeTours, totalTours } = response.data;
      setChartData({
        labels: ['Publicados', 'Borradores'],
        datasets: [
          {
            data: [activeTours, totalTours - activeTours],
            backgroundColor: ['#22C55E', '#E2E8F0'],
            borderWidth: 0,
          },
        ],
      });
    } catch {
      // Silently fail
    }
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' as const },
    },
  };

  return (
    <div className="h-64">
      <Doughnut options={options} data={chartData} />
    </div>
  );
}
