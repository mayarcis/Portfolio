import { Box, Container, Typography, IconButton } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";

export default function Footer() {
    return (
        <Box sx={{ bgcolor: "#0b0c10", borderTop: "1px solid #2a2d35", py: 4 }}>
            <Container>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 3 }}>

                    
                    <Box sx={{ textAlign: "left" }}>
                        <Typography sx={{ color: "white", fontSize: "23px", fontWeight: "bold" }}>
                            Mayar<span style={{ color: "#780418" }}>.</span>
                        </Typography>
                        <Typography sx={{ color: "#9ca3af", fontSize: "14px", fontFamily: "monospace" }}>
                            {"// "}I turn ideas into websites.
                        </Typography>
                    </Box>

                    
                    <Box sx={{ display: "flex", gap: 1.5 }}>
                        <IconButton
                            href="https://github.com/mayarcis"
                            target="_blank"
                            aria-label="GitHub"
                            sx={{ color: "#9ca3af", border: "1px solid #2a2d35", "&:hover": { color: "white", bgcolor: "#780418" } }}
                        >
                            <GitHubIcon fontSize="small" />
                        </IconButton>

                        <IconButton
                            href="https://www.linkedin.com/in/mayar-al-tashatsha-a96479390/"
                            target="_blank"
                            aria-label="LinkedIn"
                            sx={{ color: "#9ca3af", border: "1px solid #2a2d35", "&:hover": { color: "white", bgcolor: "#780418" } }}
                        >
                            <LinkedInIcon fontSize="small" />
                        </IconButton>

                        <IconButton
                            href="https://mail.google.com/mail/?view=cm&to=mayartashtoush74@gmail.com"
                            target="_blank"
                            aria-label="Email"
                            sx={{ color: "#9ca3af", border: "1px solid #2a2d35", "&:hover": { color: "white", bgcolor: "#780418" } }}
                        >
                            <EmailIcon fontSize="small" />
                        </IconButton>
                    </Box>
                </Box>

                <Typography sx={{ color: "#6b7280", fontSize: "13px", textAlign: "center", mt: 4 }}>
                    © {new Date().getFullYear()} Mayar. All Rights Reserved.
                </Typography>
            </Container>
        </Box>
    );
}