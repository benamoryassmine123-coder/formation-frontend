import { Link, useLocation } from "react-router-dom";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonIcon from "@mui/icons-material/Person";
import SchoolIcon from "@mui/icons-material/School";
import GroupsIcon from "@mui/icons-material/Groups";
import EventIcon from "@mui/icons-material/Event";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import SettingsIcon from "@mui/icons-material/Settings";

const menuItems = [
  { label: "Dashboard", icon: DashboardIcon, path: "/" },
  { label: "Formateurs", icon: PersonIcon, path: "/formateurs" },
  { label: "Formations", icon: SchoolIcon, path: "/formations" },
  { label: "Participants", icon: GroupsIcon, path: "/participants" },
  { label: "Calendrier", icon: EventIcon, path: "/calendrier" },
  { label: "Rapports", icon: AssessmentIcon, path: "/rapports" },
  { label: "Assistant IA", icon: SmartToyIcon, path: "/chatbot" },
];

export default function Sidebar() {
  const location = useLocation();

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <Box
      sx={{
        width: "250px",
        background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
        color: "white",
        minHeight: "100vh",
        padding: "24px 0",
        overflowY: "auto",
        boxShadow: "2px 0 12px rgba(0,0,0,0.15)",
        position: "sticky",
        top: 0,
        "&::-webkit-scrollbar": { width: 6 },
        "&::-webkit-scrollbar-track": { backgroundColor: "#1e293b" },
        "&::-webkit-scrollbar-thumb": { backgroundColor: "#475569", borderRadius: 3 },
      }}
    >
      {/* Logo Section */}
      <Box sx={{ px: 3, mb: 3 }}>
        <Typography
          sx={{
            fontSize: 18,
            fontWeight: 700,
            background: "linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: 0.5,
          }}
        >
          Formation CNI
        </Typography>
        <Typography sx={{ fontSize: 11, color: "#94a3b8", mt: 0.5 }}>
          Administration
        </Typography>
      </Box>

      <Divider sx={{ borderColor: "#334155", mb: 2 }} />

      {/* Menu Items */}
      <List sx={{ px: 1 }}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);

          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={Link}
                to={item.path}
                sx={{
                  mx: 1,
                  borderRadius: 2,
                  transition: "all 0.3s ease",
                  color: active ? "#60a5fa" : "#cbd5e1",
                  backgroundColor: active ? "rgba(96, 165, 250, 0.1)" : "transparent",
                  borderLeft: active ? "3px solid #60a5fa" : "3px solid transparent",
                  pl: active ? "calc(12px - 3px)" : 3,
                  "&:hover": {
                    backgroundColor: "rgba(96, 165, 250, 0.08)",
                    color: "#93c5fd",
                    transform: "translateX(4px)",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: "inherit",
                    minWidth: 40,
                  }}
                >
                  <Icon />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    sx: { fontSize: 14, fontWeight: active ? 600 : 500 },
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ borderColor: "#334155", my: 2 }} />

      {/* Bottom Section */}
      <Box sx={{ px: 3, py: 2 }}>
        <ListItemButton
          component={Link}
          to="/settings"
          sx={{
            borderRadius: 2,
            color: location.pathname.includes("settings") ? "#60a5fa" : "#cbd5e1",
            backgroundColor: location.pathname.includes("settings")
              ? "rgba(96, 165, 250, 0.1)"
              : "transparent",
            mb: 1,
            "&:hover": {
              backgroundColor: "rgba(96, 165, 250, 0.08)",
            },
          }}
        >
          <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
            <SettingsIcon />
          </ListItemIcon>
          <ListItemText
            primary="Paramètres"
            primaryTypographyProps={{ sx: { fontSize: 14 } }}
          />
        </ListItemButton>
      </Box>
    </Box>
  );
}