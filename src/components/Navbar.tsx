import { Link } from "react-router-dom"

function Navbar({ page }: { page: string }) {
    return (
        <>
            <div className="fixed top-0 z-10 flex h-32 w-full items-center justify-between bg-white p-4 text-black">
                <div className="flex items-center justify-start">
                    <img src="/imgs/fcclalogo.png" className="ml-16 h-24 w-auto"></img>
                    <img src="/imgs/ihslogo.png" className="ml-6 h-20 w-auto"></img>
                </div>
                <div className="mr-16 flex items-center justify-end space-x-8 font-museoSans text-sm font-medium uppercase">
                    <Link to="/" className={page === "/" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>Home</Link>
                    <Link to="/fccla" className={page === "/fccla" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>What is FCCLA</Link>
                    <Link to="/about" className={page === "/about" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>About us</Link>
                    <Link to="/awards" className={page === "/awards" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>Awards</Link>
                    <Link to="/officers" className={page === "/officers" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>Officers</Link>
                    <Link to="/supporters" className={page === "/supporters" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>Supporters</Link>
                    <Link to="/contact" className={page === "/contact" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>Contact</Link>
                    <Link to="/contact" className={page === "/contact" ? "text-fcclared-100" : "transition-colors hover:text-fcclared-100"}>
                        <button className="bg-fcclared-100 px-6 py-3 font-museoSans font-medium text-white transition-colors hover:bg-fcclared-200">
                            JOIN NOW
                        </button>
                    </Link>
                </div>
            </div>
        </>
    )
}

export default Navbar
