
import { Box, Typography, Divider } from "@mui/material";

import CoffeeIcon from '@mui/icons-material/Coffee';
import DataObjectIcon from '@mui/icons-material/DataObject';
import CodeIcon from '@mui/icons-material/Code';
import LanguageIcon from '@mui/icons-material/Language';

import HtmlIcon from '@mui/icons-material/Html';
import CssIcon from '@mui/icons-material/Css';
import HubIcon from '@mui/icons-material/Hub';
import WidgetsIcon from '@mui/icons-material/Widgets';

import ApiIcon from '@mui/icons-material/Api';
import WebhookIcon from '@mui/icons-material/Webhook';
import StorageIcon from '@mui/icons-material/Storage';

import AccountTreeIcon from '@mui/icons-material/AccountTree';
import GitHubIcon from '@mui/icons-material/GitHub';
import TerminalIcon from '@mui/icons-material/Terminal';

import BoltIcon from '@mui/icons-material/Bolt';
import ComputerIcon from '@mui/icons-material/Computer';
import JavascriptIcon from '@mui/icons-material/Javascript';
import GridViewIcon from '@mui/icons-material/GridView';

export default function Skills() {
    return (
        <Box id="skills" sx={{ bgcolor: "#0b0b0b", color: "white", p: 3 }}>
            <Typography variant="h3" sx={{ fontWeight: "bold", mb: 4 }}>
                Skills
            </Typography>


            <Box sx={{ display: "flex", gap: 2, mb: 5 }}>
                <Typography sx={{ writingMode: "vertical-rl", transform: "rotate(180deg)", borderLeft: "2px solid #7c2807", p: 1 }}>
                    Languages
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                    <Box sx={{ bgcolor: "#1c1f24", borderRadius: 2, p: 2, width: 165, display: "flex", alignItems: "center", gap: 2 }}>
                        <CoffeeIcon sx={{ color: "#f89820", fontSize: 30 }} />
                        <Typography>Java</Typography>
                    </Box>

                    <Box sx={{ bgcolor: "#1c1f24", borderRadius: 2, p: 2, width: 165, display: "flex", alignItems: "center", gap: 2 }}>
                        <DataObjectIcon sx={{ color: "#3776ab", fontSize: 30 }} />
                        <Typography>Python</Typography>
                    </Box>

                    <Box sx={{ bgcolor: "#1c1f24", borderRadius: 2, p: 2, width: 165, display: "flex", alignItems: "center", gap: 2 }}>
                        <CodeIcon sx={{ color: "#9b4f96", fontSize: 30 }} />
                        <Typography>C#</Typography>
                    </Box>

                    <Box sx={{ bgcolor: "#1c1f24", borderRadius: 2, p: 2, width: 165, display: "flex", alignItems: "center", gap: 2 }}>
                        <LanguageIcon sx={{ color: "#777bb4", fontSize: 30 }} />
                        <Typography>PHP</Typography>
                    </Box>
                </Box>
            </Box>
            <br/>


            <Box sx={{ display: "flex", gap: 2, mb: 5 }}>
                <Typography sx={{ writingMode: "vertical-rl", transform: "rotate(180deg)", borderLeft: "2px solid #7c2807", p: 1 }}>
                    Frontend
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>

                    <Box sx={{ bgcolor: "#1c1f24", borderRadius: 2, p: 2, width: 165, display: "flex", alignItems: "center", gap: 2 }}>
                        <HtmlIcon sx={{ color: "#e34f26", fontSize: 30 }} />
                        <Typography>HTML</Typography>
                    </Box>

                    <Box sx={{ bgcolor: "#1c1f24", borderRadius: 2, p: 2, width: 165, display: "flex", alignItems: "center", gap: 2 }}>
                        <CssIcon sx={{ color: "#1572b6", fontSize: 30 }} />
                        <Typography>CSS</Typography>
                    </Box>

                    <Box sx={{ bgcolor: "#1c1f24", borderRadius: 2, p: 2, width: 165, display: "flex", alignItems: "center", gap: 2 }}>
                        <JavascriptIcon sx={{ color: "#f7df1e", fontSize: 30 }} />
                        <Typography>JavaScript</Typography>
                    </Box>

                    <Box sx={{ bgcolor: "#1c1f24", borderRadius: 2, p: 2, width: 165, display: "flex", alignItems: "center", gap: 2 }}>
                        <HubIcon sx={{ color: "#61dafb", fontSize: 30 }} />
                        <Typography>React</Typography>
                    </Box>

                    <Box sx={{ bgcolor: "#1c1f24", borderRadius: 2, p: 2, width: 165, display: "flex", alignItems: "center", gap: 2 }}>
                        <WidgetsIcon sx={{ color: "#007fff", fontSize: 30 }} />
                        <Typography>Material UI</Typography>
                    </Box>

                    <Box sx={{ bgcolor: "#1c1f24", borderRadius: 2, p: 2, width: 165, display: "flex", alignItems: "center", gap: 2 }}>
                        <GridViewIcon sx={{ color: "#7952b3", fontSize: 30 }} />
                        <Typography>Bootstrap</Typography>
                    </Box>

                </Box>
            </Box>
            <br/>

            <Box sx={{ display: "flex", gap: 2, mb: 5 }}>
                <Typography sx={{ writingMode: "vertical-rl", transform: "rotate(180deg)", borderLeft: "2px solid #7c2807", p: 1 }}>
                    Backend
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>


                    <Box sx={{ bgcolor: "#1c1f24", borderRadius: 2, p: 2, width: 165, display: "flex", alignItems: "center", gap: 2 }}>
                        <StorageIcon sx={{ color: "#4479a1", fontSize: 30 }} />
                        <Typography>MySQL</Typography>
                    </Box>

                </Box>

            </Box>
            <br/>


            <Box sx={{ display: "flex", gap: 2, mb: 5 }}>
                <Typography sx={{
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                    borderLeft: "2px solid #7c2807",
                    p: 1
                }}>
                    DevOps
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>

                    <Box sx={{ bgcolor: "#1c1f24", borderRadius: 2, p: 2, width: 165, display: "flex", alignItems: "center", gap: 2 }}>
                        <AccountTreeIcon sx={{ color: "#f05032", fontSize: 30 }} />
                        <Typography>Git</Typography>
                    </Box>

                    <Box sx={{ bgcolor: "#1c1f24", borderRadius: 2, p: 2, width: 165, display: "flex", alignItems: "center", gap: 2 }}>
                        <GitHubIcon sx={{ color: "white", fontSize: 30 }} />
                        <Typography>GitHub</Typography>
                    </Box>


                    <Box sx={{ bgcolor: "#1c1f24", borderRadius: 2, p: 2, width: 165, display: "flex", alignItems: "center", gap: 2 }}>
                        <StorageIcon sx={{ color: "#2496ed", fontSize: 30 }} />
                        <Typography>Docker</Typography>
                    </Box>


                    <Box sx={{ bgcolor: "#1c1f24", borderRadius: 2, p: 2, width: 165, display: "flex", alignItems: "center", gap: 2 }}>
                        <ComputerIcon sx={{ color: "#007acc", fontSize: 30 }} />
                        <Typography>VS Code</Typography>
                    </Box>

                </Box>
            </Box>

            <Divider sx={{ borderColor: "#252525", my: 7 }} />


        </Box>

    );
}

