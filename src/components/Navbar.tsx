import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useState } from "react"
import { Link } from "react-router-dom"

function Navbar({ page }: { page: string }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    return (
        <>
            <div className="top-0 z-10 fixed xl:flex justify-between items-center hidden bg-white p-4 w-full h-32 text-black">
                <div className="flex justify-start items-center">
                    <img src="/imgs/fcclalogo.png" className="ml-16 w-auto h-24" alt="FCCLA Logo" />
                    <img src="/imgs/ihslogo.png" className="ml-6 w-auto h-20" alt="IHS Logo" />
                </div>
                <div className="flex justify-end items-center space-x-8 mr-16 font-medium font-museoSans text-sm uppercase">
                    <Link to="/" className={page === "/" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>Home</Link>
                    <Link to="/fccla" className={page === "/fccla" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>What is FCCLA</Link>
                    <Link to="/about" className={page === "/about" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>About us</Link>
                    <Link to="/awards" className={page === "/awards" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>Awards</Link>
                    <Link to="/officers" className={page === "/officers" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>Officers</Link>
                    <Link to="/supporters" className={page === "/supporters" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>Supporters</Link>
                    <Link to="/contact" className={page === "/contact" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>Contact</Link>
                    <Link to="/about#join" className={page === "/contact" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>
                        <button className="bg-fcclared-100 hover:bg-fcclared-200 px-6 py-3 font-medium font-museoSans text-white transition-colors">
                            JOIN NOW
                        </button>
                    </Link>
                </div>

            </div>
            <div className="top-0 z-10 fixed flex justify-between items-center xl:hidden bg-white p-4 w-full h-28 text-black">
                <div className="flex justify-start items-center">
                    <img
                        src="/imgs/fcclalogo.png"
                        className="ml-2 sm:ml-4 md:ml-8 lg:ml-16 w-auto h-20"
                        alt="FCCLA Logo"
                    />
                    <img src="/imgs/ihslogo.png" className="ml-6 w-auto h-12" alt="IHS Logo" />
                </div>
                <div className="top-8 right-10 z-10 fixed xl:hidden">
                    <button onClick={toggleMenu} className="focus:outline-none">
                        <FontAwesomeIcon icon={faBars} size="3x" />
                    </button>
                </div>
            </div>
            <div className={`fixed inset-0 z-20 bg-greyscale-100 transition-transform duration-200 ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
                <button onClick={toggleMenu} className="top-10 right-14 z-30 absolute">
                    <FontAwesomeIcon icon={faXmark} size="3x" />
                </button>
                <div className="flex flex-col gap-6 ml-8">
                    <span className="mt-28 font-bold text-4xl">
                        Issaquah High
                        <br />
                        FCCLA
                    </span>
                    <Link to="/" onClick={toggleMenu}><span className={`font-museoSans text-2xl uppercase ${page === "/" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}`}>Home</span></Link>
                    <Link to="/fccla" onClick={toggleMenu}><span className={`font-museoSans text-2xl uppercase ${page === "/fccla" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}`}>What is FCCLA</span></Link>
                    <Link to="/about" onClick={toggleMenu}><span className={`font-museoSans text-2xl uppercase ${page === "/about" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}`}>About us</span></Link>
                    <Link to="/awards" onClick={toggleMenu}><span className={`font-museoSans text-2xl uppercase ${page === "/awards" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}`}>Awards</span></Link>
                    <Link to="/officers" onClick={toggleMenu}><span className={`font-museoSans text-2xl uppercase ${page === "/officers" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}`}>Officers</span></Link>
                    <Link to="/supporters" onClick={toggleMenu}><span className={`font-museoSans text-2xl uppercase ${page === "/supporters" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}`}>Supporters</span></Link>
                    <Link to="/contact" onClick={toggleMenu}><span className={`font-museoSans text-2xl uppercase ${page === "/contact" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}`}>Contact</span></Link>
                    <Link to="/about#join" onClick={toggleMenu}>
                        <button className="bg-fcclared-100 hover:bg-fcclared-200 px-6 py-3 font-medium font-museoSans text-white transition-colors">
                            JOIN NOW
                        </button>
                    </Link>
                </div>
            </div>
        </>
    )
}

export default Navbar
