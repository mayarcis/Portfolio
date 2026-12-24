
import { Box, Button, Container, Divider, Typography } from "@mui/material";
import PageviewIcon from '@mui/icons-material/Pageview';

export default function Hero() {
    return (
        <>
        <br/><br/><br/>
        <Box sx={{ bgcolor: "#0b0b0b", color: "white", minHeight: "100vh" }}>
            <Container sx={{ py: 4 }}>

               
                <Box sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    
                    gap: 5,
                    p: 3
                }}>

                    <Box sx={{ textAlign: "left", flex: 1 }}>
                        <Typography sx={{ color: "#7c2807" }}>
                            Available for work
                        </Typography>

                        <Typography sx={{ fontSize: "40px", fontWeight: "bold" }}>
                            Hi, I'm <span style={{ color: "#7c2807" }}>Mayar</span>
                        </Typography>

                        <Typography>
                            I'm a student at Yarmouk University.<br />
                            Learning Full Stack Web Development at
                            <span style={{ color: "#7c2807" }}> SDK Jordan</span><br />
                            Fast learner and always trying new things.
                        </Typography>

                        <Box sx={{ mt: 3, display: "flex", gap: 2, flexWrap: "wrap" }}>
                            <Button
                                variant="contained"
                                sx={{
                                    bgcolor: "#7c2807",
                                    color: "#111",
                                    borderRadius: "30px",
                                    "&:hover": { bgcolor: "#ddd" }
                                }}
                            >
                                
                                View my work
                                <PageviewIcon/>
                            </Button>

                            <Button
                                variant="outlined"
                                sx={{
                                    color: "#fff",
                                    borderColor: "#444",
                                    borderRadius: "30px",
                                    "&:hover": { borderColor: "#fff" }
                                }}
                            >
                                Get in touch
                            </Button>
                        </Box>
                    </Box>

                    <Box
                        component="img"
                        src="image.jpg"
                        alt="Profile"
                        sx={{
                            width: "250px",
                            height: "300px",
                            objectFit: "cover",
                            borderRadius: "15px"
                        }}
                    />
                </Box>

               
                <Divider sx={{ borderColor: "#252525", my: 7 }} />


            </Container>
        </Box>
        </>
    );
}
