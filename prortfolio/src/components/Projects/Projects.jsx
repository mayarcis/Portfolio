import { Box, Container, Typography, Button } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";

export default function Projects() {
  return (
    <Box id="projects" sx={{ bgcolor: "#0b0c10", color: "white", minHeight: "100vh", pt: 14, pb: 5 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: "flex", gap: 5, flexWrap: "wrap", alignItems: "flex-start" }}>


          <Box sx={{ width: "30%", minWidth: 250, textAlign: "left", fontFamily: "monospace" }}>
            <Typography sx={{ fontFamily: "monospace", color: "#9ca3af" }}>

            </Typography>

            <Typography sx={{ fontFamily: "monospace", fontSize: "44px", fontWeight: "bold", mt: 2 }}>
              <span style={{ color: "#780418" }}>&lt;</span>
              Projects
              <span style={{ color: "#780418" }}> /&gt;</span>
            </Typography>

            <Typography sx={{ fontFamily: "monospace", color: "#9ca3af", mt: 2}}>
              {"// "}Here are some projects I've worked on during my learning journey.
            </Typography>
          </Box>


          <Box sx={{ flex: 1, minWidth: 280, display: "flex", flexDirection: "column", gap: 2 }}>

            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", border: "1px solid #333", borderRadius: 2, p: 2 }}>
              <Box component="img" src="/Movies.jpg" alt="Cinema Ticket Booking" sx={{ width: 180, height: 110, objectFit: "cover" }} />
              <Box sx={{ flex: 1, minWidth: 220, textAlign: "left" }}>
                <Typography variant="h6">Cinema Ticket Booking</Typography>
                <Typography sx={{ color: "gray", fontSize: 14 }}>
                  A Python project for managing cinema bookings using a custom
                  file-based data engine.
                </Typography>
                <Button href="https://github.com/mayarcis/CinemaTicketBooking" target="_blank" startIcon={<GitHubIcon />} sx={{ color: "white" }}>
                  GitHub
                </Button>
              </Box>
            </Box>

            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", border: "1px solid #333", borderRadius: 2, p: 2 }}>
              <Box component="img" src="/library.jpg" alt="Library Management System" sx={{ width: 180, height: 110, objectFit: "cover" }} />
              <Box sx={{ flex: 1, minWidth: 220, textAlign: "left" }}>
                <Typography variant="h6">Library Management System</Typography>
                <Typography sx={{ color: "gray", fontSize: 14 }}>
                  A Python desktop application for managing books, members and
                  reservations.
                </Typography>
                <Button href="https://github.com/mayarcis/LibraryManagementSystem" target="_blank" startIcon={<GitHubIcon />} sx={{ color: "white" }}>
                  GitHub
                </Button>
              </Box>
            </Box>

            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", border: "1px solid #333", borderRadius: 2, p: 2 }}>
              <Box component="img" src="/smilehub.jpg" alt="SmileHub" sx={{ width: 180, height: 110, objectFit: "cover" }} />
              <Box sx={{ flex: 1, minWidth: 220, textAlign: "left" }}>
                <Typography variant="h6">SmileHub</Typography>
                <Typography sx={{ color: "gray", fontSize: 14 }}>
                  A dental clinic website with appointment booking and PHP/MySQL
                  integration.
                </Typography>
                <Button href="https://github.com/mayarcis/SmileHub" target="_blank" startIcon={<GitHubIcon />} sx={{ color: "white" }}>
                  GitHub
                </Button>
              </Box>
            </Box>

            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", border: "1px solid #333", borderRadius: 2, p: 2 }}>
              <Box component="img" src="/rag.jpg" alt="RAG Application" sx={{ width: 180, height: 110, objectFit: "cover" }} />
              <Box sx={{ flex: 1, minWidth: 220, textAlign: "left" }}>
                <Typography variant="h6">RAG Application</Typography>
                <Typography sx={{ color: "gray", fontSize: 14 }}>
                  A Retrieval-Augmented Generation application using FastAPI and
                  MongoDB.
                </Typography>
                <Button href="https://github.com/mayarcis/mini_rag" target="_blank" startIcon={<GitHubIcon />} sx={{ color: "white" }}>
                  GitHub
                </Button>
              </Box>
            </Box>

          </Box>
        </Box>
      </Container>
    </Box>
  );
}