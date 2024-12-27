import { Helmet, HelmetProvider } from "react-helmet-async"
import { Link } from "react-router-dom"

function Unknown() {

    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>Page Not Found | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
            <div className="flex flex-col items-center w-full h-screen align-middle">
                <span className="mt-36 font-extrabold font-museoSans text-[125px] lg:text-[250px] select-none">
                    4
                    <span className="text-fcclared-100">0</span>
                    4
                </span>
                <span className="mt-46 font-museoSans text-2xl select-none">huh... how did you get here?</span>
                <Link to="/" className="mt-10"><span className="font-museoSans text-2xl text-fcclared-100 hover:text-fcclared-200 transition-colors select-none">Click here to go home</span></Link>
            </div>
        </>
    )
}

export default Unknown
