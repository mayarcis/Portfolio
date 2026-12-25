import { Box, Button, Container, Divider, Typography } from "@mui/material";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import RotatingMascot from "./RotatingMascot";
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';

export default function Hero() {
    const mainColor = "#780418";

    return (
        <Box sx={{
            bgcolor: "#0b0c10",
            color: "white",
            minHeight: "100vh",
            width: "100%",
            overflow: "hidden"
        }}>

            <Container maxWidth="lg" sx={{ pt: 14, pb: 5 }}>

                <Box sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 5,
                    flexWrap: "wrap"
                }}>


                    <Box sx={{ flex: "1 ", minWidth: 0, textAlign: "left" }}>

                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 4 }}>
                            <Box sx={{
                                width: "9px",
                                height: "9px",
                                borderRadius: "50%",
                                bgcolor: mainColor
                            }} />
                            <Typography sx={{
                                color: "#9ca3af",
                                fontSize: "14px",
                                fontFamily: "monospace"
                            }}>
                                Available for Learn ~ Based in Jordan.
                            </Typography>
                        </Box>

                        <Typography
                            component="h1"
                            sx={{
                                fontSize: "80px",
                                fontWeight: "bold",
                                lineHeight: 0.8,

                            }}
                        >
                            Small steps
                            <span style={{ color: mainColor }}> big things</span>
                            <br />
                            ahead
                        </Typography>

                        <Typography sx={{
                            mt: 4,
                            maxWidth: "560px",
                            color: "#9ca3af",
                            fontSize: "15px",
                            textAlign: "left"
                        }}>
                            I'm Mayar, a student at Yarmouk University. I started from the
                            very first step, and now I'm training in Full Stack Web
                            Development at
                            <span style={{ color: mainColor }}> SDK Jordan</span>, with a
                            clear goal and a passion for discovering new things.
                        </Typography>

                        <Box sx={{ mt: 5, display: "flex", gap: 2, flexWrap: "wrap" }}>
                            <Button
                                variant="contained"
                                 href="#project"
                                sx={{
                                    bgcolor: mainColor,
                                    color: "white",
                                    textTransform: "none",
                                    fontFamily: "Poppins, sans-serif",
                                    fontSize: "14px",
                                    p: 1.5,
                                    minWidth: "160px",
                                    borderRadius: "8px",
                                   
                                    "&:hover": { bgcolor: "#96061f" }
                                }}
                            >
                                View my work<ArrowUpwardIcon/>
                            </Button>

                            <Button
                                variant="outlined"
                                herf='#Contact'
                                sx={{
                                    color: "white",
                                    borderColor: "#2a2d35",
                                    textTransform: "none",
                                    fontFamily: "Poppins, sans-serif",
                                    fontSize: "14px",
                                    fontWeight: 500,
                                    p: 1.5,
                                    minWidth: "160px",
                                    borderRadius: "8px",
                                    "&:hover": { borderColor: "white" }
                                }}
                            >
                                Get in touch<ArrowForwardIcon />
                            </Button>
                        </Box>
                    </Box>


                    <Box sx={{
                        width: "420px",
                        height: "480px",
                        maxWidth: "100%",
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