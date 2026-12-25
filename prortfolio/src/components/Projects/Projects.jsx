import { Box, Typography, Button } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import CodeIcon from "@mui/icons-material/Code";

export default function Projects() {
  return (
    <>
      

      <Box sx={{ bgcolor: "#0b0b0b", color: "white", p: 3,}}>
        <Box sx={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
          <Box sx={{ width: "30%", minWidth: 250, textAlign: "left" }}>
            <CodeIcon sx={{ fontSize: 100, color: "#7c2807" }} />

            <Typography variant="h3" sx={{ fontWeight: "bold", mt: 2 }}>
              My Projects
            </Typography>

            <Typography sx={{ color: "gray", mt: 2 }}>
              Here are some projects I've worked on during my learning journey.
            </Typography>
          </Box>

          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 2,
              minWidth: 280,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                bgcolor: "#151515",
                border: "1px solid #333",
                borderRadius: 2,
                p: 2,
                flexWrap: "wrap",
              }}
            >
              <Box
                component="img"
                src="/Movies.jpg"
                sx={{
                  width: 180,
                  height: 110,
                  objectFit: "cover",
                  borderRadius: 2,
                }}
              />

              <Box sx={{ flex: 1, textAlign: "left" }}>
                <Typography variant="h6">Cinema Ticket Booking</Typography>
                <Button
                  href="https://github.com/mayarcis/CinemaTicketBooking"
                  target="_blank"
                  startIcon={<GitHubIcon />}
                  sx={{ color: "white", textTransform: "none" }}
                >
                  GitHub
                </Button>
                <Typography sx={{ color: "gray", fontSize: 14 }}>
                  A Python project for managing cinema bookings using a custom
                  file-based data engine.
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                bgcolor: "#151515",
                border: "1px solid #333",
                borderRadius: 2,
                p: 2,
                flexWrap: "wrap",
              }}
            >
              <Box
                component="img"
                src="/library.jpg"
                sx={{
                  width: 180,
                  height: 110,
                  objectFit: "cover",
                  borderRadius: 2,
                }}
              />

              <Box sx={{ flex: 1, textAlign: "left" }}>
                <Typography variant="h6">Library Management System</Typography>
                <Button
                  href="https://github.com/mayarcis/LibraryManagementSystem"
                  target="_blank"
                  startIcon={<GitHubIcon />}
                  sx={{ color: "white", textTransform: "none" }}
                >
                  GitHub
                </Button>
                <Typography sx={{ color: "gray", fontSize: 14 }}>
                  A Python desktop application for managing books, members and
                  reservations.
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                bgcolor: "#151515",
                border: "1px solid #333",
                borderRadius: 2,
                p: 2,
                flexWrap: "wrap",
              }}
            >
              <Box
                component="img"
                src="/smilehub.jpg"
                sx={{
                  width: 180,
                  height: 110,
                  objectFit: "cover",
                  borderRadius: 2,
                }}
              />

              <Box sx={{ flex: 1, textAlign: "left" }}>
                <Typography variant="h6">SmileHub</Typography>
                <Button
                  href="https://github.com/mayarcis/SmileHub"
                  target="_blank"
                  startIcon={<GitHubIcon />}
                  sx={{ color: "white", textTransform: "none" }}
                >
                  GitHub
                </Button>
                <Typography sx={{ color: "gray", fontSize: 14 }}>
                  A dental clinic website with appointment booking and PHP/MySQL
                  integration.
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                bgcolor: "#151515",
                border: "1px solid #333",
                borderRadius: 2,
                p: 2,
                flexWrap: "wrap",
              }}
            >
              <Box
                component="img"
                src="/rag.jpg"
                sx={{
                  width: 180,
                  height: 110,
                  objectFit: "cover",
                  borderRadius: 2,
                }}
              />

              <Box sx={{ flex: 1, textAlign: "left" }}>
                <Typography variant="h6">RAG Application</Typography>
                <Button
                  href="https://github.com/mayarcis/mini_rag"
                  target="_blank"
                  startIcon={<GitHubIcon />}
                  sx={{ color: "white", textTransform: "none" }}
                >
                  GitHub
                </Button>
                <Typography sx={{ color: "gray", fontSize: 14 }}>
                  A Retrieval-Augmented Generation application using FastAPI and
                  MongoDB.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
