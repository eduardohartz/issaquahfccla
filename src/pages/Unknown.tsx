import { Link } from "react-router-dom"

function Unknown() {

    return (
        <>
            <title>Page Not Found | Issaquah FCCLA</title>
            <div className="flex h-screen w-full flex-col items-center align-middle">
                <span className="mt-36 select-none font-museo-sans text-[125px] font-extrabold lg:text-[250px]">
                    4
                    <span className="text-fcclared-100">0</span>
                    4
                </span>
                <span className="mt-46 select-none font-museo-sans text-2xl">huh... how did you get here?</span>
                <Link to="/" className="mt-10"><span className="select-none font-museo-sans text-2xl text-fcclared-100 transition-colors hover:text-fcclared-200">Click here to go home</span></Link>
            </div>
        </>
    )
}

export default Unknown
