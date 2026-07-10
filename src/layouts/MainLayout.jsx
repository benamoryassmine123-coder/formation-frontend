import { Box, Container } from "@mui/material";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function MainLayout({ children }) {
  return (
    <Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <Box
          sx={{
            flex: 1,
            overflow: "auto",
            background: "linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)",
            "&::-webkit-scrollbar": { width: 8 },
            "&::-webkit-scrollbar-track": { backgroundColor: "#e5e7eb" },
            "&::-webkit-scrollbar-thumb": { backgroundColor: "#9ca3af", borderRadius: 4 },
          }}
        >
          <Container
            maxWidth="xl"
            sx={{
              py: 4,
              px: { xs: 2, sm: 3, md: 4 },
            }}
          >
            {children}
          </Container>
        </Box>
      </Box>
    </Box>
  );
}