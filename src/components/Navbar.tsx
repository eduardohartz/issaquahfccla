import { Link } from "react-router-dom"

function Navbar({ page }: { page: string }) {
    return (
        <>
            <div className="fixed top-0 z-10 flex h-32 w-full items-center justify-between bg-white p-4 text-black shadow">
                <div className="justify-start flex items-center">
                    <img src="/imgs/fcclalogo.png" className="ml-16 h-24 w-auto"></img>
                    <img src="/imgs/ihslogo.png" className="ml-10 h-20 w-auto"></img>
                </div>
                <div className="mr-16 flex justify-end space-x-6 font-museoSans text-sm font-bold uppercase">
                    <Link to="/" className={page === "/" ? "text-fcclared-100" : ""}>Home</Link>
                    <Link to="/fccla" className={page === "/fccla" ? "text-fcclared-100" : ""}>What is FCCLA</Link>
                    <Link to="/about" className={page === "/about" ? "text-fcclared-100" : ""}>About us</Link>
                    <Link to="/awards" className={page === "/awards" ? "text-fcclared-100" : ""}>Awards</Link>
                    <Link to="/officers" className={page === "/officers" ? "text-fcclared-100" : ""}>Officers</Link>
                    <Link to="/supporters" className={page === "/supporters" ? "text-fcclared-100" : ""}>Our supporters</Link>
                    <Link to="/contact" className={page === "/contact" ? "text-fcclared-100" : ""}>Contact us</Link>
                </div>
            </div>
        </>
    )
}

export default Navbar
