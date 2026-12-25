
import { Box, Button, Container, Divider, Typography } from "@mui/material";
import PageviewIcon from "@mui/icons-material/Pageview";
import RotatingMascot from "./RotatingMascot";

export default function Hero() {
    return (
        <Box sx={{
            bgcolor: "#0b0b0b",
            color: "white",
            minHeight: "100vh",
            width: "100%",
            overflow: "hidden"
        }}>
            <Container sx={{ py: 5 }}>

                <Box sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 5,
                    p: 3,
                    flexWrap: "wrap",
                    boxSizing: "border-box"
                }}>

                    <Box sx={{
                        textAlign: "left",
                        flex: "1 1 280px",
                        minWidth: 0,
                        width: "100%"
                    }}>
                        <Typography sx={{ color: "#7c2807" }}>
                            Available for work
                        </Typography>

                        <Typography sx={{
                            fontSize: "40px",
                            fontWeight: "bold"
                        }}>
                            Hi, I'm <span style={{ color: "#7c2807" }}>Mayar</span>
                        </Typography>

                        <Typography sx={{ lineHeight: 1.8 }}>
                            I'm a student at Yarmouk University.<br />
                            Learning Full Stack Web Development at
                            <span style={{ color: "#7c2807" }}> SDK Jordan</span><br />
                            Fast learner and always trying new things.
                        </Typography>

                        <Box sx={{
                            mt: 3,
                            display: "flex",
                            gap: 2,
                            flexWrap: "wrap"
                        }}>
                            <Button
                                variant="contained"
                                sx={{
                                    bgcolor: "#7c2807",
                                    color: "white",
                                    borderRadius: "30px",
                                    "&:hover": { bgcolor: "#963b18" }
                                }}
                            >
                                View my work
                                <PageviewIcon sx={{ ml: 1 }} />
                            </Button>

                            <Button
                                variant="outlined"
                                sx={{
                                    color: "white",
                                    borderColor: "#444",
                                    borderRadius: "30px",
                                    "&:hover": { borderColor: "white" }
                                }}
                            >
                                Get in touch
                            </Button>
                        </Box>
                    </Box>

                    <Box sx={{
                        width: "350px",
                        height: "400px",
                        maxWidth: "100%",
                        flexShrink: 1,
                        mx: "auto"
                    }}>
                        <RotatingMascot />
                    </Box>

                </Box>

                <Divider sx={{ borderColor: "#252525", my: 5 }} />

            </Container>
        </Box>
    );
}
