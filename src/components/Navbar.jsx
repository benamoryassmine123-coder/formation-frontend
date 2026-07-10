import { Box, AppBar, Toolbar, Typography, Avatar, IconButton, Menu, MenuItem, Badge, useTheme, Tooltip, Snackbar, Alert } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import SearchIcon from "@mui/icons-material/Search";
import HelpIcon from "@mui/icons-material/Help";
import { useState } from "react";

export default function Navbar() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifAnchor, setNotifAnchor] = useState(null);
  const [searchActive, setSearchActive] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", type: "info" });
  const theme = useTheme();

  const notifications = [
    { id: 1, message: "3 nouveaux participants inscrits", time: "Il y a 2h", unread: true },
    { id: 2, message: "Formation React complétée", time: "Il y a 4h", unread: false },
    { id: 3, message: "Rapport mensuel prêt", time: "Hier", unread: false },
  ];

  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleNotif = (event) => {
    setNotifAnchor(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNotifClose = () => {
    setNotifAnchor(null);
  };

  const handleLogout = () => {
    setSnackbar({ open: true, message: "Déconnecté avec succès", type: "success" });
    handleClose();
  };

  return (
    <>
      <AppBar
        position="static"
        sx={{
          background: "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <Toolbar sx={{ py: 2 }}>
          {/* Logo/Title */}
          <Box sx={{ flex: 1 }}>
            <Typography
              sx={{
                fontSize: 18,
                fontWeight: 700,
                background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: 0.5,
              }}
            >
              🎓 Formation CNI
            </Typography>
          </Box>

          {/* Search Bar */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              backgroundColor: searchActive ? "#f3f4f6" : "transparent",
              borderRadius: 2,
              px: 1.5,
              py: 0.5,
              transition: "all 0.3s ease",
              mr: 2,
            }}
          >
            <SearchIcon sx={{ color: "#6b7280", mr: 1 }} />
            <input
              type="text"
              placeholder="Chercher..."
              onFocus={() => setSearchActive(true)}
              onBlur={() => setSearchActive(false)}
              style={{
                border: "none",
                backgroundColor: "transparent",
                outline: "none",
                width: 150,
                fontSize: 13,
                color: "#374151",
              }}
            />
          </Box>

          {/* Right Section */}
          <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
            {/* Help */}
            <Tooltip title="Aide">
              <IconButton
                sx={{
                  color: "#6b7280",
                  "&:hover": { color: "#3b82f6", backgroundColor: "#eff6ff" },
                  borderRadius: 2,
                  p: 1.5,
                }}
              >
                <HelpIcon />
              </IconButton>
            </Tooltip>

            {/* Notifications */}
            <Tooltip title="Notifications">
              <IconButton
                onClick={handleNotif}
                sx={{
                  color: "#6b7280",
                  "&:hover": { color: "#3b82f6", backgroundColor: "#eff6ff" },
                  borderRadius: 2,
                  p: 1.5,
                }}
              >
                <Badge badgeContent={unreadCount} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* Settings */}
            <Tooltip title="Paramètres">
              <IconButton
                sx={{
                  color: "#6b7280",
                  "&:hover": { color: "#3b82f6", backgroundColor: "#eff6ff" },
                  borderRadius: 2,
                  p: 1.5,
                }}
              >
                <SettingsIcon />
              </IconButton>
            </Tooltip>

            {/* User Menu */}
            <Box sx={{ ml: 1 }}>
              <Tooltip title="Menu utilisateur">
                <IconButton
                  onClick={handleMenu}
                  sx={{
                    p: 0,
                    border: "2px solid #e5e7eb",
                    borderRadius: 2,
                    "&:hover": { borderColor: "#3b82f6", backgroundColor: "#eff6ff" },
                    transition: "all 0.3s ease",
                  }}
                >
                  <Avatar
                    sx={{
                      background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
                      fontWeight: 700,
                      fontSize: 14,
                    }}
                  >
                    YB
                  </Avatar>
                </IconButton>
              </Tooltip>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                sx={{
                  "& .MuiPaper-root": {
                    boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                    borderRadius: 2,
                    mt: 1,
                  },
                }}
              >
                <MenuItem disabled sx={{ fontWeight: 600 }}>
                  Yassmine Ben Amor
                </MenuItem>
                <MenuItem disabled sx={{ fontSize: 12, color: "#6b7280" }}>
                  Administrateur
                </MenuItem>
                <MenuItem onClick={handleClose} sx={{ mt: 1 }}>
                  👤 Mon Profil
                </MenuItem>
                <MenuItem onClick={handleClose}>⚙️ Paramètres</MenuItem>
                <MenuItem onClick={handleClose}>📊 Mes Rapports</MenuItem>
                <MenuItem onClick={handleLogout} sx={{ color: "#ef4444", mt: 1 }}>
                  <LogoutIcon sx={{ mr: 1, fontSize: 18 }} />
                  Déconnexion
                </MenuItem>
              </Menu>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Notifications Menu */}
      <Menu
        anchorEl={notifAnchor}
        open={Boolean(notifAnchor)}
        onClose={handleNotifClose}
        sx={{
          "& .MuiPaper-root": {
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
            borderRadius: 2,
            mt: 1,
            minWidth: 350,
          },
        }}
      >
        <Box sx={{ p: 2, borderBottom: "1px solid #e5e7eb" }}>
          <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
            Notifications ({unreadCount} non lues)
          </Typography>
        </Box>
        {notifications.map((notif) => (
          <MenuItem
            key={notif.id}
            sx={{
              p: 1.5,
              backgroundColor: notif.unread ? "#eff6ff" : "transparent",
              borderLeft: notif.unread ? "3px solid #3b82f6" : "3px solid transparent",
              "&:hover": { backgroundColor: "#f3f4f6" },
            }}
          >
            <Box>
              <Typography sx={{ fontSize: 13, fontWeight: notif.unread ? 600 : 400 }}>
                {notif.message}
              </Typography>
              <Typography sx={{ fontSize: 11, color: "#6b7280", mt: 0.5 }}>
                {notif.time}
              </Typography>
            </Box>
          </MenuItem>
        ))}
        <MenuItem sx={{ p: 2, textAlign: "center", justifyContent: "center", color: "#3b82f6" }}>
          Voir toutes les notifications
        </MenuItem>
      </Menu>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity={snackbar.type} sx={{ borderRadius: 2 }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}