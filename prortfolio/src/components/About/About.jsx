import { Box, Container, Typography, Divider } from "@mui/material";

export default function About() {
    const mainColor = "#780418";

    return (
        <Box id="about" sx={{ bgcolor: "#0b0c10", color: "white", py: 5 }}>
            <Container maxWidth="lg">

                <Box sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    flexWrap: "wrap"
                }}>

                    <Box
                        component="img"
                        src="image.jpg"
                        alt="Mayar"
                        sx={{
                            width: 300,
                            height: 300,
                            borderRadius: "50%",
                            objectFit: "cover",
                            border:'3px solid ',
                            m: "auto"
                        }}
                    />

                    <Box sx={{ flex: 1, minWidth: "280px", textAlign: "left" }}>

                        <Box sx={{
                            bgcolor: "#11151c",
                            border: "1px solid #2a2d35",
                            borderRadius: "10px",
                            overflow: "hidden",
                            fontFamily: "monospace"
                        }}>

                           
                            <Box sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                                p: 1.5,
                                borderBottom: "1px solid #2a2d35"
                            }}>
                                <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#ff5f56" }} />
                                <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#ffbd2e" }} />
                                <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "#27c93f" }} />
                                <Typography sx={{ fontFamily: "monospace", fontSize: "13px", color: "#9ca3af", mx: "auto" }}>
                                    mayar / terminal
                                </Typography>
                            </Box>

                            
                            <Box sx={{ p: 3 }}>
                                <Typography sx={{ fontFamily: "monospace", mb: 2 }}>
                                    <span style={{ color: "#d9455f" }}>~ $</span> about-me
                                </Typography>

                                <Typography sx={{ fontFamily: "monospace", color: "#9fe0b8", fontSize: "17px", mb: 2 }}>
                                    I'm curious about how technology works and how
                                    ideas can be transformed into real applications.
                                </Typography>

                                <Typography sx={{ fontFamily: "monospace", color: "#9ca3af", fontSize: "14px", lineHeight: 1.8, mb: 2 }}>
                                    I enjoy exploring new concepts, experimenting
                                    with code, and learning through practical experience.
                                    I believe every project is an opportunity to improve
                                    and discover something new.
                                </Typography>

                                <Typography sx={{ fontFamily: "monospace", color: "#9ca3af", fontSize: "14px", lineHeight: 1.8 }}>
                                    I'm always looking for ways to challenge myself,
                                    develop my problem-solving skills, and grow in
                                    the world of software development.
                                </Typography>
                            </Box>
                        </Box>

                    </Box>
                </Box>

                <Divider sx={{ borderColor: "#252525", my: 7 }} />

            </Container>
        </Box>
    );
}