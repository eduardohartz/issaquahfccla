import { Helmet, HelmetProvider } from "react-helmet-async"

function Contact() {
    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>Contact Us | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
            <div className="mt-40 flex h-screen w-screen flex-col items-center gap-14">
                <div className="flex w-[90%] flex-col items-center gap-4 lg:w-1/2">
                    <span className="text-center font-museoSans text-6xl font-semibold leading-tight">
                        Contact Us
                    </span>
                    <span className="block text-center font-montserrat text-xl font-light leading-8 tracking-widest">
                        Got questions about our FCCLA chapter? We're here to help! Reach out to us below for more information about our programs, events, or how you can get involved.
                    </span>
                </div>
                <img src="/imgs/issaquahhigh/building.webp" className="h-[350px] w-[90%] max-w-[1000px] rounded-3xl object-cover object-[50%_45%]" alt="FCCLA nationals 2024" />
            </div>
        </>
    )
}

export default Contact
