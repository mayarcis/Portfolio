import { Box, Typography, IconButton, Divider } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";

export default function Footer() {
    return (
        <Box sx={{ bgcolor: "#0b0b0b", px: 3, py: 4 }}>

            <Divider sx={{ borderColor: "#333", mb: 3 }} />

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 2,
                    maxWidth: "1200px",
                    mx: "auto"
                }}
            >
                <Box sx={{ display: "flex", gap: 1 }}>
                    <IconButton
                        href="https://github.com/mayarcis"
                        target="_blank"
                        sx={{
                            color: "white",
                            "&:hover": { color: "#7c2807" }
                        }}
                    >
                        <GitHubIcon />
                    </IconButton>

                    <IconButton
                        href="https://www.linkedin.com/in/mayar-al-tashatsha-a96479390/"
                        target="_blank"
                        sx={{
                            color: "white",
                            "&:hover": { color: "#7c2807" }
                        }}
                    >
                        <LinkedInIcon />
                    </IconButton>

                    <IconButton
                       href="https://mail.google.com/mail/?view=cm&to=mayartashtoush74@gmail.com"
                        sx={{
                            color: "white",
                            "&:hover": { color: "#7c2807" }
                        }}
                    >
                        <EmailIcon />
                    </IconButton>
                </Box>

                <Typography
                    sx={{
                        color: "#999",
                        fontSize: "14px",
                        textAlign: "center"
                    }}
                >
                    © {new Date().getFullYear()} Mayar. All Rights Reserved.
                </Typography>
            </Box>

        </Box>
    );
}