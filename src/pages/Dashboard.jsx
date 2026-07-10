import { useState } from "react";
import {
  Grid,
  Paper,
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  Avatar,
  AvatarGroup,
  LinearProgress,
  Tabs,
  Tab,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import StatCard from "../components/StatCard";
import PageHeader from "../components/PageHeader";

import SchoolIcon from "@mui/icons-material/School";
import PersonIcon from "@mui/icons-material/Person";
import GroupsIcon from "@mui/icons-material/Groups";
import EventIcon from "@mui/icons-material/Event";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Tooltip as ChartTooltip,
  Legend,
  Filler,
} from "chart.js";

import { Bar, Line, Doughnut, Radar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Filler,
  ChartTooltip,
  Legend
);

function TabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 2 }}>{children}</Box>}
    </div>
  );
}

export default function Dashboard() {
  const [tabValue, setTabValue] = useState(0);
  const [openDialog, setOpenDialog] = useState(false);

  const participantsChartData = {
    labels: ["Jan", "Fév", "Mars", "Avr", "Mai", "Juin", "Juil"],
    datasets: [
      {
        label: "Participants",
        data: [50, 70, 95, 110, 140, 180, 200],
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: "#3b82f6",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
      },
    ],
  };

  const formationsChartData = {
    labels: ["Java", "React", "Spring", "Oracle", "IA"],
    datasets: [
      {
        label: "Formations",
        data: [8, 12, 10, 6, 14],
        backgroundColor: ["#3b82f6", "#ef4444", "#f59e0b", "#10b981", "#8b5cf6"],
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const departmentData = {
    labels: ["Développement", "DevOps", "Data", "Management"],
    datasets: [
      {
        data: [45, 20, 18, 17],
        backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
        borderColor: "#fff",
        borderWidth: 3,
      },
    ],
  };

  const performanceData = {
    labels: ["Ponctualité", "Qualité", "Engagement", "Satisfaction", "Résultats"],
    datasets: [
      {
        label: "Score",
        data: [92, 88, 95, 85, 90],
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        borderWidth: 2,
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

  const recentActivities = [
    {
      id: 1,
      type: "formation",
      title: "Formation React",
      description: "Ahmed Ben Salah a créé une nouvelle formation",
      time: "Il y a 2h",
      icon: SchoolIcon,
      color: "#3b82f6",
    },
    {
      id: 2,
      type: "participant",
      title: "Nouvel inscrit",
      description: "5 nouveaux participants pour React",
      time: "Il y a 4h",
      icon: GroupsIcon,
      color: "#10b981",
    },
    {
      id: 3,
      type: "completion",
      title: "Formation terminée",
      description: "Spring Boot completée à 100%",
      time: "Hier",
      icon: TaskAltIcon,
      color: "#f59e0b",
    },
  ];

  const upcomingEvents = [
    { id: 1, title: "Formation React", date: "07 Juillet", formateur: "Ahmed Ben Salah", participants: 12 },
    { id: 2, title: "Spring Boot", date: "10 Juillet", formateur: "Sami Trabelsi", participants: 8 },
    { id: 3, title: "IA avancée", date: "15 Juillet", formateur: "Ali Mohamed", participants: 5 },
  ];

  return (
    <>
      <PageHeader title="Dashboard" />

      {/* KPI Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Formateurs"
            value="25"
            icon={PersonIcon}
            color="#3b82f6"
            bgColor="#eff6ff"
            trend="+2 cette semaine"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Formations"
            value="18"
            icon={SchoolIcon}
            color="#10b981"
            bgColor="#f0fdf4"
            trend="+3 ce mois"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Participants"
            value="320"
            icon={GroupsIcon}
            color="#f59e0b"
            bgColor="#fffbeb"
            trend="+15 nouveaux"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Taux Complétion"
            value="94%"
            icon={CheckCircleIcon}
            color="#8b5cf6"
            bgColor="#f5f3ff"
            trend="+3% vs avant"
          />
        </Grid>
      </Grid>

      {/* Main Charts Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Evolution Line Chart */}
        <Grid item xs={12} lg={8}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              background: "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
              <Box>
                <Typography sx={{ fontWeight: 600, fontSize: 18, mb: 1 }}>
                  Évolution des Participants
                </Typography>
                <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                  Tendance croissante cette année
                </Typography>
              </Box>
              <Chip
                icon={<TrendingUpIcon />}
                label="Hausse +18%"
                color="success"
                variant="outlined"
              />
            </Box>
            <Box sx={{ height: 300 }}>
              <Line data={participantsChartData} options={chartOptions} />
            </Box>
          </Paper>
        </Grid>

        {/* Department Distribution */}
        <Grid item xs={12} lg={4}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              background: "linear-gradient(135deg, #fff 0%, #f8f9ff 100%)",
            }}
          >
            <Box sx={{ mb: 2 }}>
              <Typography sx={{ fontWeight: 600, fontSize: 18, mb: 1 }}>
                Répartition
              </Typography>
              <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                Par département
              </Typography>
            </Box>
            <Box sx={{ height: 300 }}>
              <Doughnut data={departmentData} options={chartOptions} />
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Secondary Charts & Content */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Formations Bar Chart */}
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              background: "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: 18, mb: 2 }}>
              Répartition des Formations
            </Typography>
            <Box sx={{ height: 250 }}>
              <Bar data={formationsChartData} options={chartOptions} />
            </Box>
          </Paper>
        </Grid>

        {/* Performance Radar Chart */}
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              background: "linear-gradient(135deg, #f0f4ff 0%, #fff 100%)",
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: 18, mb: 2 }}>
              Score de Performance
            </Typography>
            <Box sx={{ height: 250 }}>
              <Radar data={performanceData} options={chartOptions} />
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Activities & Events Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Recent Activities */}
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              background: "linear-gradient(135deg, #fff 0%, #f8f9ff 100%)",
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: 18, mb: 3 }}>
              Activités Récentes
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {recentActivities.map((activity) => {
                const ActivityIcon = activity.icon;
                return (
                  <Card
                    key={activity.id}
                    sx={{
                      background: `linear-gradient(135deg, ${activity.color}08 0%, ${activity.color}04 100%)`,
                      border: `1px solid ${activity.color}20`,
                      borderRadius: 1.5,
                    }}
                  >
                    <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                      <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
                        <Box
                          sx={{
                            backgroundColor: `${activity.color}15`,
                            p: 1,
                            borderRadius: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <ActivityIcon sx={{ fontSize: 20, color: activity.color }} />
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
                            {activity.title}
                          </Typography>
                          <Typography sx={{ fontSize: 12, color: "#6b7280", my: 0.5 }}>
                            {activity.description}
                          </Typography>
                          <Typography sx={{ fontSize: 11, color: "#9ca3af" }}>
                            {activity.time}
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                );
              })}
            </Box>
          </Paper>
        </Grid>

        {/* Upcoming Events */}
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              background: "linear-gradient(135deg, #fef3c7 0%, #fff 100%)",
              border: "1px solid #fcd34d",
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
              <Typography sx={{ fontWeight: 600, fontSize: 18 }}>
                Prochains Événements
              </Typography>
              <Button size="small" sx={{ color: "#f59e0b" }}>
                Voir Plus
              </Button>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {upcomingEvents.map((event) => (
                <Card
                  key={event.id}
                  sx={{
                    background: "white",
                    borderRadius: 1.5,
                    "&:hover": { boxShadow: "0 4px 12px rgba(0,0,0,0.1)" },
                  }}
                >
                  <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
                      <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
                        {event.title}
                      </Typography>
                      <Chip
                        size="small"
                        label={event.date}
                        icon={<EventIcon />}
                        sx={{ backgroundColor: "#fef3c7", color: "#92400e" }}
                      />
                    </Box>
                    <Typography sx={{ fontSize: 12, color: "#6b7280", mb: 1 }}>
                      Formateur: {event.formateur}
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <GroupsIcon sx={{ fontSize: 16, color: "#3b82f6" }} />
                      <Typography sx={{ fontSize: 12, color: "#3b82f6", fontWeight: 500 }}>
                        {event.participants} participants
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Bottom Section - Quick Actions & Stats */}
      <Grid container spacing={3}>
        {/* Quick Actions */}
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              background: "linear-gradient(135deg, #f0f4ff 0%, #fff 100%)",
              border: "1px solid #e5e7eb",
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: 18, mb: 3 }}>
              Actions Rapides
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <Button
                fullWidth
                variant="outlined"
                endIcon={<ArrowRightIcon />}
                sx={{
                  justifyContent: "space-between",
                  textTransform: "none",
                  fontSize: 14,
                  py: 1.5,
                  borderColor: "#3b82f6",
                  color: "#3b82f6",
                  "&:hover": { backgroundColor: "#eff6ff" },
                }}
              >
                Ajouter une Formation
              </Button>

              <Button
                fullWidth
                variant="outlined"
                endIcon={<ArrowRightIcon />}
                sx={{
                  justifyContent: "space-between",
                  textTransform: "none",
                  fontSize: 14,
                  py: 1.5,
                  borderColor: "#10b981",
                  color: "#10b981",
                  "&:hover": { backgroundColor: "#f0fdf4" },
                }}
              >
                Inscrire un Participant
              </Button>

              <Button
                fullWidth
                variant="outlined"
                endIcon={<ArrowRightIcon />}
                sx={{
                  justifyContent: "space-between",
                  textTransform: "none",
                  fontSize: 14,
                  py: 1.5,
                  borderColor: "#f59e0b",
                  color: "#f59e0b",
                  "&:hover": { backgroundColor: "#fffbeb" },
                }}
              >
                Consulter le Calendrier
              </Button>

              <Button
                fullWidth
                variant="outlined"
                endIcon={<ArrowRightIcon />}
                sx={{
                  justifyContent: "space-between",
                  textTransform: "none",
                  fontSize: 14,
                  py: 1.5,
                  borderColor: "#8b5cf6",
                  color: "#8b5cf6",
                  "&:hover": { backgroundColor: "#f5f3ff" },
                }}
              >
                Voir les Rapports
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* System Status & Health */}
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 2,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              background: "linear-gradient(135deg, #e0f2fe 0%, #fff 100%)",
              border: "1px solid #bae6fd",
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: 18, mb: 3 }}>
              État du Système
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography sx={{ fontSize: 13, fontWeight: 500 }}>
                    Serveur
                  </Typography>
                  <Chip size="small" label="En ligne" color="success" />
                </Box>
                <LinearProgress variant="determinate" value={100} sx={{ height: 6, borderRadius: 3 }} />
              </Box>

              <Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography sx={{ fontSize: 13, fontWeight: 500 }}>
                    Base de données
                  </Typography>
                  <Chip size="small" label="Optimale" color="success" />
                </Box>
                <LinearProgress variant="determinate" value={98} sx={{ height: 6, borderRadius: 3 }} />
              </Box>

              <Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography sx={{ fontSize: 13, fontWeight: 500 }}>
                    Stockage
                  </Typography>
                  <Chip size="small" label="64%" />
                </Box>
                <LinearProgress variant="determinate" value={64} sx={{ height: 6, borderRadius: 3 }} />
              </Box>

              <Box sx={{ mt: 2, p: 2, backgroundColor: "#f0f9ff", borderRadius: 1.5, border: "1px solid #bae6fd" }}>
                <Typography sx={{ fontSize: 12, color: "#0369a1", fontWeight: 500 }}>
                  ℹ️ Tout fonctionne correctement. Dernier scan il y a 5 minutes.
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
}