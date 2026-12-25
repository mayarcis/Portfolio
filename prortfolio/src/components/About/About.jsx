
import { Box, Button, Typography,Divider} from "@mui/material";
import VisibilityIcon from '@mui/icons-material/Visibility';
import EmailIcon from '@mui/icons-material/Email';

export default function About() {
    return (
        <Box id="about" sx={{
            bgcolor: "#0b0b0b",
            color: "white",
            p:1,
          
            }}>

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
                        m: "auto"
                    }}
                />

                <Box sx={{ flex: 1, minWidth: "280px" }}>

                    <Typography variant="h2" 
                    sx={{
                        textAlign: "center",
                        fontWeight: "bold",
                        fontSize:"50px",
                        mb: 4,
                        textAlign: "left"
                    }}>
                        About Me
                    </Typography>

                    <Typography sx={{ color: "#ccc", fontSize: "20px",  mb: 2,textAlign: "left"}}>
                        I'm curious about how technology works and how
                        ideas can be transformed into real applications.
                    </Typography>

                    <Typography sx={{ color: "#999", fontSize: "15px", mb: 2,textAlign: "left" }}>
                        I enjoy exploring new concepts, experimenting
                        with code, and learning through practical experience.
                        I believe every project is an opportunity to improve
                        and discover something new.
                    </Typography>

                    <Typography sx={{ color: "#999", fontSize: "15px", textAlign: "left"}}>
                        I'm always looking for ways to challenge myself,
                        develop my problem-solving skills, and grow in
                        the world of software development.
                    </Typography>





                </Box>

            </Box>
            <Divider sx={{ borderColor: "#252525", my: 7 }} />
        </Box>
    );
}
