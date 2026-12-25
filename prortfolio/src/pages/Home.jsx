import { Box } from "@mui/material"
import Header from "../shared/Header"
import Hero from "../components/Hero/Hero"

import Footer from "../shared/Footer"
import Contact from "./Contact"
import About from "./About";
import Skills from "../components/Skills/Skills"
import Projects from "../components/Projects/Projects"


export default function Home() {
    return (
        <>
            <Header />
            
            <Box id="home"><Hero /></Box>
            <Box id="#about"><About/></Box>
            <Box id="#projeact"><Projects/><Box/>
            <Skills />
            
            <Box id="#Contact"><Contact/></Box>
            
            <Footer />
        </Box>
        </>
    )
}