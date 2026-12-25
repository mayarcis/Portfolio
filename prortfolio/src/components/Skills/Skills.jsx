import { Box, Container, Typography, Divider } from "@mui/material";

import CoffeeIcon from '@mui/icons-material/Coffee';
import DataObjectIcon from '@mui/icons-material/DataObject';
import CodeIcon from '@mui/icons-material/Code';
import LanguageIcon from '@mui/icons-material/Language';
import HtmlIcon from '@mui/icons-material/Html';
import CssIcon from '@mui/icons-material/Css';
import HubIcon from '@mui/icons-material/Hub';
import WidgetsIcon from '@mui/icons-material/Widgets';
import StorageIcon from '@mui/icons-material/Storage';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import GitHubIcon from '@mui/icons-material/GitHub';
import ComputerIcon from '@mui/icons-material/Computer';
import JavascriptIcon from '@mui/icons-material/Javascript';
import GridViewIcon from '@mui/icons-material/GridView';

export default function Skills() {
    const mainColor = "#780418";
    
    const rowStyle = {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 3,
        py: 3,
        borderTop: "1px solid #1d2027"
    };

    const titleStyle = {
        width: 130,
        textAlign: "left",
        fontFamily: "monospace",
        color: "#9ca3af",
        borderLeft: `3px solid ${mainColor}`,
        pl: 1.5
    };

    const cardsStyle = { flex: 1, minWidth: "260px", display: "flex", flexWrap: "wrap", gap: 2 };

    const cardStyle = {
        bgcolor: "#11151c",
        border: "1px solid #2a2d35",
        borderRadius: "10px",
        p: 2,
        width: 165,
        display: "flex",
        alignItems: "center",
        gap: 2,
        "&:hover": { borderColor: mainColor }
    };

    return (
        <Box id="skills" sx={{ bgcolor: "#0b0c10", color: "white", py: 5 }}>
            <Container maxWidth="lg">


                <Box sx={rowStyle}>
                    <Typography sx={titleStyle}>Languages</Typography>
                    <Box sx={cardsStyle}>
                        <Box sx={cardStyle}>
                            <CoffeeIcon sx={{ color: "#f89820", fontSize: 30 }} />
                            <Typography>Java</Typography>
                        </Box>
                        <Box sx={cardStyle}>
                            <DataObjectIcon sx={{ color: "#3776ab", fontSize: 30 }} />
                            <Typography>Python</Typography>
                        </Box>
                        <Box sx={cardStyle}>
                            <CodeIcon sx={{ color: "#9b4f96", fontSize: 30 }} />
                            <Typography>C#</Typography>
                        </Box>
                        <Box sx={cardStyle}>
                            <LanguageIcon sx={{ color: "#777bb4", fontSize: 30 }} />
                            <Typography>PHP</Typography>
                        </Box>
                    </Box>
                </Box>

                <Box sx={rowStyle}>
                    <Typography sx={titleStyle}>Frontend</Typography>
                    <Box sx={cardsStyle}>
                        <Box sx={cardStyle}>
                            <HtmlIcon sx={{ color: "#e34f26", fontSize: 30 }} />
                            <Typography>HTML</Typography>
                        </Box>
                        <Box sx={cardStyle}>
                            <CssIcon sx={{ color: "#1572b6", fontSize: 30 }} />
                            <Typography>CSS</Typography>
                        </Box>
                        <Box sx={cardStyle}>
                            <JavascriptIcon sx={{ color: "#f7df1e", fontSize: 30 }} />
                            <Typography>JavaScript</Typography>
                        </Box>
                        <Box sx={cardStyle}>
                            <HubIcon sx={{ color: "#61dafb", fontSize: 30 }} />
                            <Typography>React</Typography>
                        </Box>
                        <Box sx={cardStyle}>
                            <WidgetsIcon sx={{ color: "#007fff", fontSize: 30 }} />
                            <Typography>Material UI</Typography>
                        </Box>
                        <Box sx={cardStyle}>
                            <GridViewIcon sx={{ color: "#7952b3", fontSize: 30 }} />
                            <Typography>Bootstrap</Typography>
                        </Box>
                    </Box>
                </Box>

                <Box sx={rowStyle}>
                    <Typography sx={titleStyle}>Backend</Typography>
                    <Box sx={cardsStyle}>
                        <Box sx={cardStyle}>
                            <StorageIcon sx={{ color: "#4479a1", fontSize: 30 }} />
                            <Typography>MySQL</Typography>
                        </Box>
                    </Box>
                </Box>

                <Box sx={rowStyle}>
                    <Typography sx={titleStyle}>DevOps</Typography>
                    <Box sx={cardsStyle}>
                        <Box sx={cardStyle}>
                            <AccountTreeIcon sx={{ color: "#f05032", fontSize: 30 }} />
                            <Typography>Git</Typography>
                        </Box>
                        <Box sx={cardStyle}>
                            <GitHubIcon sx={{ color: "white", fontSize: 30 }} />
                            <Typography>GitHub</Typography>
                        </Box>
                        <Box sx={cardStyle}>
                            <StorageIcon sx={{ color: "#2496ed", fontSize: 30 }} />
                            <Typography>Docker</Typography>
                        </Box>
                        <Box sx={cardStyle}>
                            <ComputerIcon sx={{ color: "#007acc", fontSize: 30 }} />
                            <Typography>VS Code</Typography>
                        </Box>
                    </Box>
                </Box>

                <Divider sx={{ borderColor: "#252525", my: 7 }} />

            </Container>
        </Box>
    );
}