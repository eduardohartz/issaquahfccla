import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useState } from "react"
import { Link } from "react-router"

function Navbar({ page }: { page: string }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    return (
        <>
            <div className="fixed top-0 z-10 hidden h-32 w-full items-center justify-between bg-white p-4 text-black xl:flex">
                <div className="flex items-center justify-start">
                    <img src="/assets/imgs/logos/fcclalogo.webp" className="ml-16 h-24 w-auto" alt="FCCLA Logo" />
                    <img src="/assets/imgs/logos/ihslogo1.webp" className="ml-6 h-20 w-auto" alt="IHS Logo" />
                </div>
                <div className="mr-16 flex items-center justify-end space-x-8 font-museo-sans text-sm font-medium uppercase">
                    <Link to="/" className={page === "/" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>Home</Link>
                    <Link to="/fccla" className={page === "/fccla" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>What is FCCLA</Link>
                    <Link to="/about" className={page === "/about" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>About us</Link>
                    <Link to="/awards" className={page === "/awards" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>Awards</Link>
                    <Link to="/officers" className={page === "/officers" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>Officers</Link>
                    <Link to="/supporters" className={page === "/supporters" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>Supporters</Link>
                    <Link to="/contact" className={page === "/contact" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>Contact</Link>
                    <Link to="/about#join" className={page === "/contact" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>
                        <button className="bg-fcclared-100 px-6 py-3 font-museo-sans font-medium text-white transition-colors hover:bg-fcclared-200 hover:cursor-pointer" aria-label="Join Now">
                            JOIN NOW
                        </button>
                    </Link>
                </div>

            </div>
            <div className="fixed top-0 z-10 flex h-28 w-full items-center justify-between bg-white p-4 text-black xl:hidden">
                <div className="flex items-center justify-start">
                    <img
                        src="/assets/imgs/logos/sfcclalogo.webp"
                        className="ml-2 h-20 w-auto sm:ml-4 md:ml-8 lg:ml-16"
                        alt="FCCLA Logo"
                    />
                    <img src="/assets/imgs/logos/ihslogo1.webp" className="ml-6 h-12 w-auto" alt="IHS Logo" />
                </div>
                <div className="fixed right-10 top-8 z-10 xl:hidden">
                    <button onClick={toggleMenu} className="focus:outline-hidden hover:cursor-pointer" aria-label="Open Navigation Menu">
                        <FontAwesomeIcon icon={faBars} size="3x" />
                    </button>
                </div>
            </div>
            <div className={`fixed inset-0 z-20 bg-greyscale-100 transition-transform duration-200 ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
                <button onClick={toggleMenu} className="absolute right-14 top-10 z-30 hover:cursor-pointer" aria-label="Close Navigation Menu">
                    <FontAwesomeIcon icon={faXmark} size="3x" />
                </button>
                <div className="ml-8 flex flex-col gap-6">
                    <span className="mt-28 text-4xl font-bold">
                        Issaquah High
                        <br />
                        FCCLA
                    </span>
                    <Link to="/" onClick={toggleMenu}><span className={`font-museo-sans text-2xl uppercase ${page === "/" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}`}>Home</span></Link>
                    <Link to="/fccla" onClick={toggleMenu}><span className={`font-museo-sans text-2xl uppercase ${page === "/fccla" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}`}>What is FCCLA</span></Link>
                    <Link to="/about" onClick={toggleMenu}><span className={`font-museo-sans text-2xl uppercase ${page === "/about" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}`}>About us</span></Link>
                    <Link to="/awards" onClick={toggleMenu}><span className={`font-museo-sans text-2xl uppercase ${page === "/awards" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}`}>Awards</span></Link>
                    <Link to="/officers" onClick={toggleMenu}><span className={`font-museo-sans text-2xl uppercase ${page === "/officers" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}`}>Officers</span></Link>
                    <Link to="/supporters" onClick={toggleMenu}><span className={`font-museo-sans text-2xl uppercase ${page === "/supporters" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}`}>Supporters</span></Link>
                    <Link to="/contact" onClick={toggleMenu}><span className={`font-museo-sans text-2xl uppercase ${page === "/contact" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}`}>Contact</span></Link>
                    <Link to="/about#join" onClick={toggleMenu}>
                        <button className="bg-fcclared-100 px-6 py-3 font-museo-sans font-medium text-white transition-colors hover:bg-fcclared-200 hover:cursor-pointer" aria-label="Join Now">
                            JOIN NOW
                        </button>
                    </Link>
                </div>
            </div>
        </>
    )
}

export default Navbar
