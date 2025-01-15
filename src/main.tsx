import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import Handler from "./Handler"
import "lenis/dist/lenis.css"
import "./assets/styles/globals.css"

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <BrowserRouter>
            <Handler />
        </BrowserRouter>
    </StrictMode>,
)
