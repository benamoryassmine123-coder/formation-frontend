import { useState } from "react";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import { fr } from "date-fns/locale";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { Paper, Box, Typography, Chip, useTheme, useMediaQuery } from "@mui/material";
import EventNoteIcon from "@mui/icons-material/EventNote";
import PageHeader from "../components/PageHeader";
import { formationsData } from "../data/mockData";

const locales = {
  fr: fr,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const events = formationsData.map((f) => ({
  id: f.id,
  title: f.titre,
  start: new Date(f.debut),
  end: new Date(f.fin),
  formateur: f.formateur,
  salle: f.salle,
}));

export default function Calendrier() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const eventStyleGetter = (event) => {
    let backgroundColor = "#3b82f6";
    if (event.title.includes("React")) backgroundColor = "#ef4444";
    if (event.title.includes("Spring")) backgroundColor = "#f59e0b";
    if (event.title.includes("IA")) backgroundColor = "#8b5cf6";

    return {
      style: {
        backgroundColor,
        borderRadius: "8px",
        opacity: 0.9,
        color: "white",
        border: "0px",
        display: "block",
      },
    };
  };

  return (
    <>
      <PageHeader title="Calendrier des Formations" />

      <Box sx={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 300px", gap: 3, mb: 3 }}>
        {/* Calendrier principal */}
        <Paper
          sx={{
            p: 2,
            height: 600,
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            borderRadius: 2,
            overflow: "auto",
            background: "linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)",
          }}
        >
          <Calendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            style={{ height: "100%", fontFamily: "system-ui" }}
            eventPropGetter={eventStyleGetter}
            onSelectEvent={(event) => setSelectedEvent(event)}
            culture="fr"
          />
        </Paper>

        {/* Détails de l'événement */}
        <Paper
          sx={{
            p: 3,
            height: "fit-content",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            borderRadius: 2,
            background: "linear-gradient(135deg, #f0f4ff 0%, #fff 100%)",
            border: "1px solid #e5e7eb",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <EventNoteIcon sx={{ mr: 1, color: "#3b82f6" }} />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Détails
            </Typography>
          </Box>

          {selectedEvent ? (
            <Box>
              <Box sx={{ mb: 2 }}>
                <Typography sx={{ fontSize: 12, color: "#6b7280", mb: 0.5 }}>
                  FORMATION
                </Typography>
                <Typography sx={{ fontWeight: 600, fontSize: 16 }}>
                  {selectedEvent.title}
                </Typography>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography sx={{ fontSize: 12, color: "#6b7280", mb: 0.5 }}>
                  FORMATEUR
                </Typography>
                <Chip
                  label={selectedEvent.formateur}
                  size="small"
                  sx={{ backgroundColor: "#e0e7ff", color: "#3730a3" }}
                />
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography sx={{ fontSize: 12, color: "#6b7280", mb: 0.5 }}>
                  SALLE
                </Typography>
                <Chip
                  label={selectedEvent.salle}
                  size="small"
                  sx={{ backgroundColor: "#fef3c7", color: "#92400e" }}
                />
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography sx={{ fontSize: 12, color: "#6b7280", mb: 0.5 }}>
                  DATE DE DÉBUT
                </Typography>
                <Typography sx={{ fontWeight: 500 }}>
                  {format(selectedEvent.start, "dd MMMM yyyy", { locale: fr })}
                </Typography>
              </Box>

              <Box>
                <Typography sx={{ fontSize: 12, color: "#6b7280", mb: 0.5 }}>
                  DATE DE FIN
                </Typography>
                <Typography sx={{ fontWeight: 500 }}>
                  {format(selectedEvent.end, "dd MMMM yyyy", { locale: fr })}
                </Typography>
              </Box>
            </Box>
          ) : (
            <Typography sx={{ color: "#9ca3af", textAlign: "center", py: 4 }}>
              Sélectionnez une formation
            </Typography>
          )}
        </Paper>
      </Box>

      {/* Légende */}
      <Paper
        sx={{
          p: 2,
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          borderRadius: 2,
          background: "linear-gradient(135deg, #fff 0%, #f8f9ff 100%)",
        }}
      >
        <Typography sx={{ fontWeight: 600, mb: 2 }}>Légende</Typography>
        <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ width: 20, height: 20, backgroundColor: "#ef4444", borderRadius: 1 }} />
            <Typography sx={{ fontSize: 14 }}>Formations React</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ width: 20, height: 20, backgroundColor: "#f59e0b", borderRadius: 1 }} />
            <Typography sx={{ fontSize: 14 }}>Spring Boot</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ width: 20, height: 20, backgroundColor: "#8b5cf6", borderRadius: 1 }} />
            <Typography sx={{ fontSize: 14 }}>Formations IA</Typography>
          </Box>
        </Box>
      </Paper>
    </>
  );
}