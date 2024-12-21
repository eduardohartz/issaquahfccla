import { AnimatePresence } from "framer-motion"
import { Route, Routes, useLocation } from "react-router-dom"

import Navbar from "./components/Navbar"
// utils
import PageTransition from "./components/PageTransition"

// Routes
import Landing from "./pages/Landing"

// 404
import Unknown from "./pages/Unknown"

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

        </>
    )
}

export default Handler
