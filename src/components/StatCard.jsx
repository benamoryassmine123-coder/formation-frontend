import { Card, CardContent, Box, Typography, useTheme } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "#3b82f6",
  trend = "+5%",
  bgColor = "#eff6ff",
}) {
  const theme = useTheme();

  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        height: "100%",
        background: `linear-gradient(135deg, ${bgColor} 0%, #ffffff 100%)`,
        border: `1px solid ${color}20`,
        transition: "all 0.3s ease",
        cursor: "pointer",
        "&:hover": {
          boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
          transform: "translateY(-4px)",
        },
      }}
    >
      <CardContent sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: 2,
          }}
        >
          {/* Left Section - Title and Value */}
          <Box sx={{ flex: 1 }}>
            <Typography
              sx={{
                fontSize: 12,
                fontWeight: 600,
                color: "#6b7280",
                textTransform: "uppercase",
                letterSpacing: 0.5,
                mb: 1,
              }}
            >
              {title}
            </Typography>

            <Typography
              sx={{
                fontSize: 36,
                fontWeight: 700,
                color: color,
                lineHeight: 1,
                mb: 1.5,
              }}
            >
              {value}
            </Typography>

            {/* Trend Badge */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                backgroundColor: "#dcfce7",
                padding: "4px 8px",
                borderRadius: 1,
                width: "fit-content",
              }}
            >
              <TrendingUpIcon sx={{ fontSize: 14, color: "#16a34a" }} />
              <Typography
                sx={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#16a34a",
                }}
              >
                {trend}
              </Typography>
            </Box>
          </Box>

          {/* Right Section - Icon */}
          <Box
            sx={{
              background: `${color}15`,
              padding: "16px",
              borderRadius: 2.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: 60,
              minHeight: 60,
            }}
          >
            <Icon sx={{ fontSize: 32, color: color }} />
          </Box>
        </Box>

        {/* Bottom Divider Line */}
        <Box
          sx={{
            marginTop: "auto",
            height: 3,
            background: `linear-gradient(90deg, ${color} 0%, ${color}20 100%)`,
            borderRadius: 2,
          }}
        />
      </CardContent>
    </Card>
  );
}