import { useState } from "react";
import {
  Paper,
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import PageHeader from "../components/PageHeader";
import { formationsData, participantsData } from "../data/mockData";
import DownloadIcon from "@mui/icons-material/Download";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import GroupsIcon from "@mui/icons-material/Groups";
import SchoolIcon from "@mui/icons-material/School";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
  <Card
    sx={{
      background: `linear-gradient(135deg, ${color}15 0%, ${color}08 100%)`,
      border: `1px solid ${color}30`,
      borderRadius: 2,
      boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
    }}
  >
    <CardContent>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <Box>
          <Typography sx={{ fontSize: 12, color: "#6b7280", mb: 1, textTransform: "uppercase" }}>
            {title}
          </Typography>
          <Typography sx={{ fontSize: 32, fontWeight: 700, color }}>
            {value}
          </Typography>
          {trend && (
            <Box sx={{ display: "flex", alignItems: "center", mt: 1, gap: 0.5 }}>
              <TrendingUpIcon sx={{ fontSize: 16, color: "#10b981" }} />
              <Typography sx={{ fontSize: 12, color: "#10b981" }}>{trend}</Typography>
            </Box>
          )}
        </Box>
        <Box sx={{ background: `${color}20`, p: 2, borderRadius: 2 }}>
          <Icon sx={{ fontSize: 32, color }} />
        </Box>
      </Box>
    </CardContent>
  </Card>
);

export default function Rapports() {
  const [chartType, setChartType] = useState("line");
  const [timeRange, setTimeRange] = useState("month");

  // Données de participation par formation
  const formationParticipants = formationsData.map((f) => ({
    ...f,
    participants: participantsData.filter((p) => p.formation === f.titre).length,
  }));

  // Données de tendance
  const trendData = {
    labels: ["Semaine 1", "Semaine 2", "Semaine 3", "Semaine 4"],
    datasets: [
      {
        label: "Nouveaux Participants",
        data: [12, 19, 8, 15],
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.05)",
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointBackgroundColor: "#3b82f6",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
      },
    ],
  };

  // Données de formations par mois
  const formationsByMonth = {
    labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil"],
    datasets: [
      {
        label: "Formations planifiées",
        data: [5, 8, 6, 9, 7, 10, formationsData.length],
        backgroundColor: [
          "#3b82f6",
          "#ef4444",
          "#f59e0b",
          "#8b5cf6",
          "#10b981",
          "#ec4899",
          "#06b6d4",
        ],
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  // Données de répartition des participants
  const participantsDistribution = {
    labels: formationParticipants.map((f) => f.titre),
    datasets: [
      {
        data: formationParticipants.map((f) => f.participants),
        backgroundColor: ["#3b82f6", "#ef4444", "#f59e0b", "#8b5cf6"],
        borderColor: "#fff",
        borderWidth: 3,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: { usePointStyle: true, padding: 20, font: { size: 12 } },
      },
      tooltip: {
        padding: 12,
        backgroundColor: "rgba(0,0,0,0.8)",
        titleFont: { size: 14 },
        bodyFont: { size: 13 },
      },
    },
  };

  return (
    <>
      <PageHeader title="Rapports et Statistiques" />

      {/* KPI Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Formations"
            value={formationsData.length}
            icon={SchoolIcon}
            color="#3b82f6"
            trend="+2 ce mois"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Participants"
            value={participantsData.length}
            icon={GroupsIcon}
            color="#10b981"
            trend="+5 inscriptions"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Taux de Complétion"
            value="94%"
            icon={TrendingUpIcon}
            color="#f59e0b"
            trend="+3% vs mois dernier"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Formations Planifiées"
            value="12"
            icon={SchoolIcon}
            color="#8b5cf6"
            trend="+4 cette semaine"
          />
        </Grid>
      </Grid>

      {/* Charts Section */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" }, gap: 3, mb: 3 }}>
        {/* Tendance des Participants */}
        <Paper
          sx={{
            p: 3,
            borderRadius: 2,
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            background: "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 16 }}>
              Tendance des Participants
            </Typography>
            <Button
              size="small"
              startIcon={<DownloadIcon />}
              sx={{ textTransform: "none", color: "#3b82f6" }}
            >
              Export
            </Button>
          </Box>
          <Box sx={{ height: 300 }}>
            <Line data={trendData} options={chartOptions} />
          </Box>
        </Paper>

        {/* Formations par Mois */}
        <Paper
          sx={{
            p: 3,
            borderRadius: 2,
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            background: "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 16 }}>
              Formations par Mois
            </Typography>
            <Button
              size="small"
              startIcon={<DownloadIcon />}
              sx={{ textTransform: "none", color: "#3b82f6" }}
            >
              Export
            </Button>
          </Box>
          <Box sx={{ height: 300 }}>
            <Bar data={formationsByMonth} options={chartOptions} />
          </Box>
        </Paper>

        {/* Répartition des Participants */}
        <Paper
          sx={{
            p: 3,
            borderRadius: 2,
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            background: "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 16 }}>
              Répartition des Participants
            </Typography>
            <Button
              size="small"
              startIcon={<DownloadIcon />}
              sx={{ textTransform: "none", color: "#3b82f6" }}
            >
              Export
            </Button>
          </Box>
          <Box sx={{ height: 300 }}>
            <Doughnut data={participantsDistribution} options={chartOptions} />
          </Box>
        </Paper>

        {/* Détails par Formation */}
        <Paper
          sx={{
            p: 3,
            borderRadius: 2,
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            background: "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
          }}
        >
          <Typography sx={{ fontWeight: 600, fontSize: 16, mb: 2 }}>
            Détails par Formation
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            {formationParticipants.map((formation, index) => (
              <Box
                key={formation.id}
                sx={{
                  p: 2,
                  backgroundColor: ["#e0e7ff", "#fee2e2", "#fef3c7", "#f3e8ff"][index],
                  borderRadius: 1.5,
                  border: `1px solid ${["#c7d2fe", "#fecaca", "#fde68a", "#e9d5ff"][index]}`,
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Box>
                    <Typography sx={{ fontWeight: 500, fontSize: 14 }}>
                      {formation.titre}
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                      {formation.formateur}
                    </Typography>
                  </Box>
                  <Typography sx={{ fontWeight: 600, fontSize: 16, color: ["#3730a3", "#991b1b", "#92400e", "#5b21b6"][index] }}>
                    {formation.participants} {formation.participants > 1 ? "participants" : "participant"}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Paper>
      </Box>
    </>
  );
}