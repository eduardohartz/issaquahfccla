import { AnimatePresence } from "framer-motion"
import Lenis from "lenis"
import { useEffect, useMemo, useState } from "react"
import { Route, Routes, useLocation } from "react-router"

import Footer from "./components/Footer"
// utils
import Navbar from "./components/Navbar"

import PageTransition from "./components/PageTransition"
// Routes
import About from "./pages/About"
import Awards from "./pages/Awards"
import Contact from "./pages/Contact"
import FCCLA from "./pages/FCCLA"
import Landing from "./pages/Landing"
import Officers from "./pages/Officers"

import Supporters from "./pages/Supporters"
// 404
import Unknown from "./pages/Unknown"
import Calendar from "./pages/Calendar"

function Handler() {
    const location = useLocation()
    const currentRoute = location.pathname
    const [isPageLoaded, setIsPageLoaded] = useState(false)

    const lenis = useMemo(() => {
        return new Lenis({
            autoRaf: true,
            smoothWheel: true,
        })
    }, [])

    lenis.stop()

    useEffect(() => {
        const handleLoad = () => {
            setIsPageLoaded(true)
        }
        handleLoad()
    }, [lenis])

    useEffect(() => {
        if (isPageLoaded) {
            lenis.stop();
            lenis.start();
            if (!location.hash) {
                lenis.scrollTo(0);
            }
        }
    }, [location, isPageLoaded, lenis]);

    if (!isPageLoaded && lenis instanceof Lenis) {
        return
    }

    return (
        <>
            {isPageLoaded
                && (
                    <PageTransition key="navbar">
                        <Navbar page={currentRoute} />
                    </PageTransition>
                )}
            <AnimatePresence mode="wait">
                <Routes location={location} key={currentRoute}>
                    {/* Main routes */}
                    <Route
                        path="/"
                        element={(
                            <PageTransition key={currentRoute}>
                                <Landing lenis={lenis} />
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
                        path="/calendar"
                        element={(
                            <PageTransition key={currentRoute}>
                                <Calendar />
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
            {isPageLoaded
                && (
                    <PageTransition key="footer">
                        <Footer />
                    </PageTransition>
                )}
        </>
    )
}

export default Handler
