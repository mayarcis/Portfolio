
import {
    Box,
    Typography,
    TextField,
    Button,
    Container
} from "@mui/material";
import Header from "../shared/Header";
import SendIcon from "@mui/icons-material/Send";
import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { useContact } from "../Hooks/useContact";

export default function Contact() {
    const { userData, setUserData, handleSubmit } = useContact();

    return (
        <>
            <Header />

            <Box sx={{
                bgcolor: "#080808",
                minHeight: "100vh",
                py: 8,
                color: "#fff"
            }}>
                <Container maxWidth="lg">
                    <Box sx={{
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                        bgcolor: "#101010",
                        border: "1px solid #252525",
                        borderRadius: "18px"
                    }}>
                        <Box sx={{
                            flex: 5,
                            p: 3,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center"
                        }}>
                            <Typography sx={{ color: "#b65a35" }}>
                                GET IN TOUCH
                            </Typography>

                            <Typography variant="h2" sx={{
                                fontWeight: "bold",
                                fontSize: "50px",
                                color: "white"
                            }}>
                                Let's work
                                <Box component="span" sx={{
                                    display: "block",
                                    color: "#b65a35",
                                    p: 1
                                }}>
                                    together
                                </Box>
                            </Typography>

                            <Typography sx={{
                                color: "#999",
                                mb: 5
                            }}>
                                Have a project in mind or just want to say hello?
                                Feel free to contact me. I'm always open to discussing
                                new projects and opportunities.
                            </Typography>

                            <Box>
                                <Box sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 2,
                                    mb: 3
                                }}>
                                    <EmailIcon sx={{ color: "#b65a35" }} />
                                    <Box>
                                        <Typography sx={{ color: "#777" }}>
                                            EMAIL
                                        </Typography>
                                        <Typography>
                                            mayartashtoush74@gmail.com
                                        </Typography>
                                    </Box>
                                </Box>

                                <Box sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 2,
                                    mb: 3
                                }}>
                                    <GitHubIcon sx={{ color: "#b65a35" }} />
                                    <Box>
                                        <Typography sx={{ color: "#777" }}>
                                            GITHUB
                                        </Typography>
                                        <Typography>
                                            mayarcis
                                        </Typography>
                                    </Box>
                                </Box>

                                <Box sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 2
                                }}>
                                    <LinkedInIcon sx={{ color: "#b65a35" }} />
                                    <Box>
                                        <Typography sx={{ color: "#777" }}>
                                            LINKEDIN
                                        </Typography>
                                        <Typography sx={{ fontSize: "14px" }}>
                                            https://www.linkedin.com/in/mayar-al-tashatsha-a96479390/
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>

                        <Box sx={{
                            flex: 7,
                            p: 5
                        }}>
                            <Typography sx={{
                                color: "#888",
                                textAlign: "center",
                                p: 1
                            }}>
                                I'd love to hear from you. Let's start a conversation.
                            </Typography>

                            <Box
                                component="form"
                                onSubmit={handleSubmit}
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 3
                                }}
                            >
                                <TextField
                                    label="Your Name"
                                    value={userData.name}
                                    onChange={(e) =>
                                        setUserData({ ...userData, name: e.target.value })
                                    }
                                    sx={{
                                        input: { color: "#fff" },
                                        label: { color: "#888" },
                                        "& fieldset": { borderColor: "#444" }
                                    }}
                                />

                                <TextField
                                    label="Email"
                                    type="email"
                                    value={userData.email}
                                    onChange={(e) =>
                                        setUserData({ ...userData, email: e.target.value })
                                    }
                                    sx={{
                                        input: { color: "#fff" },
                                        label: { color: "#888" },
                                        "& fieldset": { borderColor: "#444" }
                                    }}
                                />

                                <TextField
                                    label="Subject"
                                    value={userData.subject}
                                    onChange={(e) =>
                                        setUserData({ ...userData, subject: e.target.value })
                                    }
                                    sx={{
                                        input: { color: "#fff" },
                                        label: { color: "#888" },
                                        "& fieldset": { borderColor: "#444" }
                                    }}
                                />

                                <TextField
                                    label="Your Message"
                                    multiline
                                    rows={5}
                                    value={userData.message}
                                    onChange={(e) =>
                                        setUserData({ ...userData, message: e.target.value })
                                    }
                                    sx={{
                                        textarea: { color: "#fff" },
                                        label: { color: "#888" },
                                        "& fieldset": { borderColor: "#444" }
                                    }}
                                />

                                <Button
                                    type="submit"
                                    fullWidth
                                    variant="contained"
                                    endIcon={<SendIcon />}
                                    sx={{
                                        bgcolor: "#a13b13",
                                        py: 2,
                                        borderRadius: "8px",
                                        fontSize: 16
                                    }}
                                >
                                    SEND MESSAGE
                                </Button>
                            </Box>
                        </Box>
                    </Box>
                </Container>
            </Box>
        </>
    );
}
