import { faEnvelope, faPhone, faUser } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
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
            <div className="mx-auto flex w-[90%] max-w-[650px] flex-col items-center justify-center gap-16">
                <span className="block text-center font-montserrat text-xl font-light leading-8 tracking-widest">
                    You can contact our chapter using the contact methods below. We'll get back to you as soon as possible!
                </span>
                <div className="flex flex-col gap-6 rounded-lg bg-greyscale-100 p-10">
                    <div className="rounded-md bg-greyscale-200 p-4">
                        <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                            <FontAwesomeIcon icon={faEnvelope} className="text-greyscale-800 mr-2" />
                            contact@issaquahfccla.org
                        </span>
                    </div>
                    <div className="rounded-md bg-greyscale-200 p-4">
                        <span className="block text-center font-montserrat text-xl font-light leading-8 tracking-widest">
                            <FontAwesomeIcon icon={faPhone} className="text-greyscale-800 mr-2" />
                            (425) 837-6000
                        </span>
                    </div>
                    <div className="rounded-md bg-greyscale-200 p-4">
                        <span className="block text-center font-montserrat text-xl font-light leading-8 tracking-widest">
                            <FontAwesomeIcon icon={faUser} className="text-greyscale-800 mr-2" />
                            Advisor - Mrs. Orton
                        </span>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Contact
