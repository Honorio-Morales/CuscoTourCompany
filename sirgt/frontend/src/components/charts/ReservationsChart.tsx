import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { dashboardService } from '../../services/dashboard.service';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'bottom' as const },
    title: { display: false },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: { color: '#F1F5F9' },
    },
    x: {
      grid: { display: false },
    },
  },
};

const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

export default function ReservationsChart() {
  const [chartData, setChartData] = useState({
    labels: monthNames,
    datasets: [
      {
        label: 'Reservas',
        data: Array(12).fill(0),
        backgroundColor: '#2563EB',
        borderRadius: 6,
      },
      {
        label: 'Ingresos (S/)',
        data: Array(12).fill(0),
        backgroundColor: '#0EA5E9',
        borderRadius: 6,
      },
    ],
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const response = await dashboardService.getMonthlyReservations();
      const monthlyData = response.data;
      const counts = monthNames.map((_, i) => {
        const found = monthlyData.find((d: any) => d.month === i + 1);
        return found?.count || 0;
      });
      const revenues = monthNames.map((_, i) => {
        const found = monthlyData.find((d: any) => d.month === i + 1);
        return found?.revenue || 0;
      });

      setChartData({
        labels: monthNames,
        datasets: [
          { label: 'Reservas', data: counts, backgroundColor: '#2563EB', borderRadius: 6 },
          { label: 'Ingresos (S/)', data: revenues, backgroundColor: '#0EA5E9', borderRadius: 6 },
        ],
      });
    } catch {
      // Silently fail
    }
  };

  return (
    <div className="h-80">
      <Bar options={options} data={chartData} />
    </div>
  );
}
