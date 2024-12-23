import { AnimatePresence } from "framer-motion"
import { Route, Routes, useLocation } from "react-router-dom"

// utils
import Navbar from "./components/Navbar"
import PageTransition from "./components/PageTransition"

import About from "./pages/About"
import Awards from "./pages/Awards"
import Contact from "./pages/Contact"
import FCCLA from "./pages/Fccla"
// Routes
import Landing from "./pages/Landing"
import Officers from "./pages/Officers"
import Supporters from "./pages/Supporters"

// 404
import Unknown from "./pages/Unknown"
import Footer from "./components/Footer"

function Handler() {
    const location = useLocation()
    const currentRoute = location.pathname

    return (
        <>
            <PageTransition key="sidebar">
                <Navbar page={currentRoute} />
            </PageTransition>
            <AnimatePresence mode="wait">
                <Routes location={location} key={currentRoute}>
                    {/* Main routes */}
                    <Route
                        path="/"
                        element={(
                            <PageTransition key={currentRoute}>
                                <Landing />
                            </PageTransition>
                        )}
                    />
                    <Route
                        path="/about"
                        element={(
                            <PageTransition key={currentRoute}>
                                <About />
                            </PageTransition>
                        )}
                    />
                    <Route
                        path="/awards"
                        element={(
                            <PageTransition key={currentRoute}>
                                <Awards />
                            </PageTransition>
                        )}
                    />
                    <Route
                        path="/contact"
                        element={(
                            <PageTransition key={currentRoute}>
                                <Contact />
                            </PageTransition>
                        )}
                    />
                    <Route
                        path="/fccla"
                        element={(
                            <PageTransition key={currentRoute}>
                                <FCCLA />
                            </PageTransition>
                        )}
                    />
                    <Route
                        path="/officers"
                        element={(
                            <PageTransition key={currentRoute}>
                                <Officers />
                            </PageTransition>
                        )}
                    />
                    <Route
                        path="/supporters"
                        element={(
                            <PageTransition key={currentRoute}>
                                <Supporters />
                            </PageTransition>
                        )}
                    />

                    {/* 404 Route */}
                    <Route
                        path="*"
                        element={(
                            <PageTransition key={currentRoute}>
                                <Unknown />
                            </PageTransition>
                        )}
                    />
                </Routes>
            </AnimatePresence>
            <PageTransition key="footer">
                <Footer />
            </PageTransition>

        </>
    )
}

export default Handler
