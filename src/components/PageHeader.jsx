import { Button, Typography, Box, Breadcrumbs, Link as MuiLink } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useLocation } from "react-router-dom";

export default function PageHeader({ title, onAdd }) {
  const location = useLocation();

  const getBreadcrumbs = () => {
    if (location.pathname === "/") return [{ label: "Dashboard" }];

    const parts = location.pathname.split("/").filter(Boolean);
    return parts.map((part) => ({
      label: part.charAt(0).toUpperCase() + part.slice(1),
    }));
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <Box
      sx={{
        mb: 4,
        pb: 3,
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      {/* Breadcrumbs */}
      <Breadcrumbs
        sx={{
          mb: 2,
          fontSize: 12,
          "& .MuiBreadcrumbs-separator": { color: "#d1d5db" },
        }}
      >
        <MuiLink href="/" underline="hover" sx={{ color: "#6b7280" }}>
          Accueil
        </MuiLink>
        {breadcrumbs.map((item, idx) => (
          <Typography key={idx} sx={{ fontSize: 12, color: "#6b7280" }}>
            {item.label}
          </Typography>
        ))}
      </Breadcrumbs>

      {/* Title and Button */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              fontSize: 32,
              background: "linear-gradient(135deg, #0f172a 0%, #3b82f6 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 0.5,
            }}
          >
            {title}
          </Typography>
          <Typography sx={{ color: "#6b7280", fontSize: 14 }}>
            Gérez et consultez vos données
          </Typography>
        </Box>

        {onAdd && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={onAdd}
            sx={{
              background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
              textTransform: "none",
              fontSize: 14,
              fontWeight: 600,
              py: 1.5,
              px: 3,
              borderRadius: 2,
              boxShadow: "0 4px 15px rgba(59, 130, 246, 0.3)",
              "&:hover": {
                boxShadow: "0 6px 20px rgba(59, 130, 246, 0.4)",
                transform: "translateY(-2px)",
              },
              transition: "all 0.3s ease",
            }}
          >
            Ajouter
          </Button>
        )}
      </Box>
    </Box>
  );
}