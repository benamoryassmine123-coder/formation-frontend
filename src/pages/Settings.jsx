import { useState } from "react";
import {
  Paper,
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Switch,
  FormControlLabel,
  Divider,
  Avatar,
  Grid,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import PersonIcon from "@mui/icons-material/Person";
import SecurityIcon from "@mui/icons-material/Security";
import NotificationsIcon from "@mui/icons-material/Notifications";
import PaletteIcon from "@mui/icons-material/Palette";
import SettingsIcon from "@mui/icons-material/Settings";
import PageHeader from "../components/PageHeader";

export default function Settings() {
  const [profile, setProfile] = useState({
    fullName: "Yassmine Ben Amor",
    email: "yassmine@gmail.com",
    phone: "22111222",
    department: "Développement",
    role: "Administrateur",
  });

  const [notifications, setNotifications] = useState({
    emailNotif: true,
    formationReminders: true,
    newCourseAlert: true,
    weeklyReport: false,
  });

  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("fr");
  const [saved, setSaved] = useState(false);

  const handleProfileChange = (field, value) => {
    setProfile({ ...profile, [field]: value });
  };

  const handleNotificationChange = (field) => {
    setNotifications({ ...notifications, [field]: !notifications[field] });
  };

  const handleSaveProfile = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <>
      <PageHeader title="Paramètres" />

      <Grid container spacing={3}>
        {/* Profile Section */}
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              borderRadius: 2,
              background: "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
              <PersonIcon sx={{ mr: 2, color: "#3b82f6", fontSize: 28 }} />
              <Typography sx={{ fontWeight: 600, fontSize: 18 }}>
                Profil Personnel
              </Typography>
            </Box>

            <Box sx={{ mb: 3, textAlign: "center" }}>
              <Avatar
                sx={{
                  width: 100,
                  height: 100,
                  mx: "auto",
                  mb: 2,
                  backgroundColor: "#3b82f6",
                  fontSize: 40,
                }}
              >
                YB
              </Avatar>
              <Typography sx={{ fontWeight: 500 }}>
                {profile.fullName}
              </Typography>
              <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                {profile.role}
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <TextField
                fullWidth
                label="Nom complet"
                value={profile.fullName}
                onChange={(e) => handleProfileChange("fullName", e.target.value)}
                variant="outlined"
                size="small"
              />

              <TextField
                fullWidth
                label="Email"
                type="email"
                value={profile.email}
                onChange={(e) => handleProfileChange("email", e.target.value)}
                variant="outlined"
                size="small"
              />

              <TextField
                fullWidth
                label="Téléphone"
                value={profile.phone}
                onChange={(e) => handleProfileChange("phone", e.target.value)}
                variant="outlined"
                size="small"
              />

              <TextField
                fullWidth
                label="Département"
                value={profile.department}
                onChange={(e) => handleProfileChange("department", e.target.value)}
                variant="outlined"
                size="small"
              />

              <TextField
                fullWidth
                label="Rôle"
                value={profile.role}
                disabled
                variant="outlined"
                size="small"
              />

              <Button
                fullWidth
                onClick={handleSaveProfile}
                startIcon={<SaveIcon />}
                variant="contained"
                sx={{
                  backgroundColor: "#3b82f6",
                  "&:hover": { backgroundColor: "#2563eb" },
                  mt: 2,
                }}
              >
                {saved ? "✓ Profil mis à jour" : "Enregistrer les modifications"}
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Security Section */}
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              borderRadius: 2,
              background: "linear-gradient(135deg, #fee2e2 0%, #fff 100%)",
              border: "1px solid #fecaca",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
              <SecurityIcon sx={{ mr: 2, color: "#ef4444", fontSize: 28 }} />
              <Typography sx={{ fontWeight: 600, fontSize: 18 }}>
                Sécurité
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Box>
                <Typography sx={{ fontWeight: 500, mb: 1, fontSize: 14 }}>
                  Mot de passe
                </Typography>
                <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    color: "#ef4444",
                    borderColor: "#fca5a5",
                    "&:hover": { backgroundColor: "#fee2e2" },
                  }}
                >
                  Changer le mot de passe
                </Button>
              </Box>

              <Divider />

              <Box>
                <Typography sx={{ fontWeight: 500, mb: 2, fontSize: 14 }}>
                  Authentification à deux facteurs
                </Typography>
                <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    color: "#f59e0b",
                    borderColor: "#fcd34d",
                    "&:hover": { backgroundColor: "#fef3c7" },
                  }}
                >
                  Activer 2FA
                </Button>
              </Box>

              <Divider />

              <Box>
                <Typography sx={{ fontWeight: 500, mb: 2, fontSize: 14 }}>
                  Sessions actives
                </Typography>
                <Card sx={{ backgroundColor: "#f9fafb", border: "1px solid #e5e7eb" }}>
                  <CardContent sx={{ py: 1.5, "&:last-child": { pb: 1.5 } }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Box>
                        <Typography sx={{ fontSize: 12, fontWeight: 500 }}>
                          Chrome - Windows
                        </Typography>
                        <Typography sx={{ fontSize: 11, color: "#6b7280" }}>
                          Session actuelle
                        </Typography>
                      </Box>
                      <Typography sx={{ fontSize: 11, color: "#10b981" }}>
                        ● Actif
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Notifications Section */}
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              borderRadius: 2,
              background: "linear-gradient(135deg, #fef3c7 0%, #fff 100%)",
              border: "1px solid #fcd34d",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
              <NotificationsIcon
                sx={{ mr: 2, color: "#f59e0b", fontSize: 28 }}
              />
              <Typography sx={{ fontWeight: 600, fontSize: 18 }}>
                Notifications
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.emailNotif}
                    onChange={() => handleNotificationChange("emailNotif")}
                  />
                }
                label={
                  <Box>
                    <Typography sx={{ fontSize: 14, fontWeight: 500 }}>
                      Notifications par email
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                      Recevez les mises à jour importantes
                    </Typography>
                  </Box>
                }
              />

              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.formationReminders}
                    onChange={() => handleNotificationChange("formationReminders")}
                  />
                }
                label={
                  <Box>
                    <Typography sx={{ fontSize: 14, fontWeight: 500 }}>
                      Rappels de formation
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                      Rappels avant chaque formation
                    </Typography>
                  </Box>
                }
              />

              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.newCourseAlert}
                    onChange={() => handleNotificationChange("newCourseAlert")}
                  />
                }
                label={
                  <Box>
                    <Typography sx={{ fontSize: 14, fontWeight: 500 }}>
                      Alerte nouvelles formations
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                      Soyez informé des nouvelles formations
                    </Typography>
                  </Box>
                }
              />

              <FormControlLabel
                control={
                  <Switch
                    checked={notifications.weeklyReport}
                    onChange={() => handleNotificationChange("weeklyReport")}
                  />
                }
                label={
                  <Box>
                    <Typography sx={{ fontSize: 14, fontWeight: 500 }}>
                      Rapport hebdomadaire
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                      Résumé de votre activité chaque semaine
                    </Typography>
                  </Box>
                }
              />
            </Box>
          </Paper>
        </Grid>

        {/* Display & Preferences Section */}
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              borderRadius: 2,
              background: "linear-gradient(135deg, #e0e7ff 0%, #fff 100%)",
              border: "1px solid #c7d2fe",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
              <PaletteIcon sx={{ mr: 2, color: "#8b5cf6", fontSize: 28 }} />
              <Typography sx={{ fontWeight: 600, fontSize: 18 }}>
                Affichage et préférences
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <FormControl fullWidth size="small">
                <InputLabel>Thème</InputLabel>
                <Select
                  value={theme}
                  label="Thème"
                  onChange={(e) => setTheme(e.target.value)}
                >
                  <MenuItem value="light">Clair</MenuItem>
                  <MenuItem value="dark">Sombre</MenuItem>
                  <MenuItem value="auto">Automatique</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth size="small">
                <InputLabel>Langue</InputLabel>
                <Select
                  value={language}
                  label="Langue"
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <MenuItem value="fr">Français</MenuItem>
                  <MenuItem value="en">English</MenuItem>
                  <MenuItem value="ar">العربية</MenuItem>
                </Select>
              </FormControl>

              <Divider sx={{ my: 2 }} />

              <FormControlLabel
                control={<Switch defaultChecked />}
                label={
                  <Box>
                    <Typography sx={{ fontSize: 14, fontWeight: 500 }}>
                      Afficher les animations
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                      Animations d'interface utilisateur
                    </Typography>
                  </Box>
                }
              />

              <FormControlLabel
                control={<Switch defaultChecked />}
                label={
                  <Box>
                    <Typography sx={{ fontSize: 14, fontWeight: 500 }}>
                      Son des notifications
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: "#6b7280" }}>
                      Son lors de nouvelles notifications
                    </Typography>
                  </Box>
                }
              />
            </Box>
          </Paper>
        </Grid>

        {/* Danger Zone */}
        <Grid item xs={12}>
          <Paper
            sx={{
              p: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              borderRadius: 2,
              background: "linear-gradient(135deg, #fef2f2 0%, #fff 100%)",
              border: "2px solid #fecaca",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <SettingsIcon sx={{ mr: 2, color: "#dc2626", fontSize: 28 }} />
              <Typography sx={{ fontWeight: 600, fontSize: 18, color: "#dc2626" }}>
                Zone critique
              </Typography>
            </Box>

            <Typography sx={{ fontSize: 14, color: "#6b7280", mb: 2 }}>
              Attention : Ces actions sont irréversibles
            </Typography>

            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Button
                variant="outlined"
                sx={{
                  color: "#dc2626",
                  borderColor: "#fca5a5",
                  "&:hover": { backgroundColor: "#fef2f2" },
                }}
              >
                Réinitialiser les données
              </Button>

              <Button
                variant="outlined"
                sx={{
                  color: "#dc2626",
                  borderColor: "#fca5a5",
                  "&:hover": { backgroundColor: "#fef2f2" },
                }}
              >
                Supprimer le compte
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
}