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
            <div className="flex flex-col items-center gap-14 mt-40 w-screen h-screen">
                <div className="flex flex-col items-center gap-4 w-[90%] lg:w-1/2">
                    <span className="font-museoSans font-semibold text-6xl text-center leading-tight">
                        Contact Us
                    </span>
                    <span className="block font-light font-montserrat text-center text-xl leading-8 tracking-widest">
                        Got questions about our FCCLA chapter? We're here to help! Reach out to us below for more information about our programs, events, or how you can get involved.
                    </span>
                </div>
                <img src="/imgs/ourchapter/building.jpg" className="rounded-3xl w-[90%] max-w-[1000px] h-[350px] object-[50%_45%] object-cover" alt="FCCLA nationals 2024" />
            </div>
            <div className="flex flex-col justify-center items-center gap-16 mx-auto w-[90%] max-w-[650px]">
                <span className="block font-light font-montserrat text-center text-xl leading-8 tracking-widest">
                    You can contact our chapter using the contact methods below. We'll get back to you as soon as possible!
                </span>
                <div className="flex flex-col gap-6 bg-greyscale-100 p-10 rounded-lg">
                    <div className="bg-greyscale-200 p-4 rounded-md">
                        <span className="block font-light font-montserrat text-xl leading-8 tracking-widest">
                            <FontAwesomeIcon icon={faEnvelope} className="mr-2 text-greyscale-800" />
                            contact@issaquahfccla.org
                        </span>
                    </div>
                    <div className="bg-greyscale-200 p-4 rounded-md">
                        <span className="block font-light font-montserrat text-center text-xl leading-8 tracking-widest">
                            <FontAwesomeIcon icon={faPhone} className="mr-2 text-greyscale-800" />
                            (425) 837-6000
                        </span>
                    </div>
                    <div className="bg-greyscale-200 p-4 rounded-md">
                        <span className="block font-light font-montserrat text-center text-xl leading-8 tracking-widest">
                            <FontAwesomeIcon icon={faUser} className="mr-2 text-greyscale-800" />
                            Advisor - Mrs. Orton
                        </span>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Contact
