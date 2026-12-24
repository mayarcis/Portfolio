import { Box } from "@mui/material"
import Header from "../shared/Header"
import Hero from "../components/Hero/Hero"
import Cards from "../components/Card/Cards"
import Footer from "../shared/Footer"
import Contact from "./Contact"

export default function Home() {
    return (
        <>
            <Header />
            <Box id="home"><Hero /></Box>
            <Box id="projects"><Cards /></Box>
            <Box id="contact"><Contact /></Box>
            <Footer />
        </>
    )
}