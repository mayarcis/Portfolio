
import { Box } from "@mui/material";
import AboutTimeline from "../components/About/About"

export default function About() {
    return (
        <Box id="about" sx={{ bgcolor: "#0b0b0b", color: "white" }}>
            <AboutTimeline />
        </Box>
    );
}
