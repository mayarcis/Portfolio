import { Box, Typography, TextField, Button, Container } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { useContact } from "../Hooks/useContact";

export default function Contact() {
    const { userData, setUserData, handleSubmit } = useContact();

    return (
        <Box id="Contact" sx={{ bgcolor: "#0b0c10", minHeight: "100vh", py: 8, color: "white" }}>
            <Container maxWidth="lg">
                <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, bgcolor: "#11151c", border: "1px solid #2a2d35", borderRadius: "10px" }}>

                    <Box sx={{ flex: 5, p: 4, textAlign: "left" }}>
                        <Typography sx={{ fontFamily: "monospace", color: "#9ca3af" }}>
                            <span style={{ color: "#d9455f" }}>~ $</span> get in touch
                        </Typography>

                        <Typography sx={{ fontSize: "50px", fontWeight: "bold", my: 2, lineHeight: 1.2 }}>
                            Let's work<br />
                            <span style={{ color: "#780418" }}>together</span>
                        </Typography>

                        <Typography sx={{ color: "#9ca3af", mb: 5 }}>
                            Have a project in mind or just want to say hello?
                            Feel free to contact me. I'm always open to discussing
                            new projects and opportunities.
                        </Typography>

                        <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
                            <EmailIcon sx={{ color: "#d9455f" }} />
                            <Typography>mayartashtoush74</Typography>
                        </Box>

                        <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
                            <GitHubIcon sx={{ color: "#d9455f" }} />
                            <Typography>mayarcis</Typography>
                        </Box>

                        <Box sx={{ display: "flex", gap: 2 }}>
                            <LinkedInIcon sx={{ color: "#d9455f" }} />
                            <Typography>mayar-al-tashatsha</Typography>
                        </Box>
                    </Box>

                    <Box sx={{ flex:7, p: 4 }}>
                        <Typography sx={{ color: "#9ca3af", textAlign: "center", mb: 2 }}>
                            I'd love to hear from you. Let's start a conversation.
                        </Typography>

                        <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                            <TextField
                                label="Your Name"
                                value={userData.name}
                                onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                                sx={{ input: { color: "white" }, label: { color: "#888" }, "& fieldset": { borderColor: "#2a2d35" } }}
                            />

                            <TextField
                                label="Email"
                                type="email"
                                value={userData.email}
                                onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                                sx={{ input: { color: "white" }, label: { color: "#888" }, "& fieldset": { borderColor: "#2a2d35" } }}
                            />

                            <TextField
                                label="Subject"
                                value={userData.subject}
                                onChange={(e) => setUserData({ ...userData, subject: e.target.value })}
                                sx={{ input: { color: "white" }, label: { color: "#888" }, "& fieldset": { borderColor: "#2a2d35" } }}
                            />

                            <TextField
                                label="Your Message"
                                multiline
                                rows={5}
                                value={userData.message}
                                onChange={(e) => setUserData({ ...userData, message: e.target.value })}
                                sx={{ textarea: { color: "white" }, label: { color: "#888" }, "& fieldset": { borderColor: "#2a2d35" } }}
                            />

                            <Button
                                type="submit"
                                variant="contained"
                                endIcon={<SendIcon />}
                                sx={{ bgcolor: "#780418", p: 1.5, borderRadius: "8px", textTransform: "none" }}
                            >
                                Send Message
                            </Button>
                        </Box>
                    </Box>

                </Box>
            </Container>
        </Box>
    );
}