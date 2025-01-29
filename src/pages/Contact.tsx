import { faEnvelope, faPhone, faUser } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

function Contact() {
    return (
        <>
            <title>Contact Us | Issaquah FCCLA</title>
            <div className="flex flex-col items-center gap-14 mt-40 xl:mb-72 w-screen h-screen xl:h-fit">
                <div className="flex flex-col items-center gap-4 w-[90%] lg:w-1/2">
                    <span className="font-museo-sans font-semibold text-5xl text-center lg:text-6xl 2xl:text-7xl leading-tight">
                        Contact Us
                    </span>
                    <span className="block font-light font-montserrat text-center text-xl 2xl:text-2xl leading-8 tracking-widest">
                        Got questions about our FCCLA chapter? We're here to help! Reach out to us below for more information about our programs, events, or how you can get involved.
                    </span>
                </div>
                <img src="/assets/imgs/chapter/building.webp" className="rounded-3xl w-[90%] xl:w-[60%] 2xl:w-[65%] 3xl:w-[55%] h-auto md:aspect-[1000/350] object-[50%_30%] object-cover" alt="IHS Chapter Building" title="Issaquah School District 411. Issaquah High School Building. Issaquah High School" />
            </div>
            <div className="flex flex-col justify-center items-center gap-16 mx-auto w-[90%] max-w-[650px]">
                <span className="block font-light font-montserrat text-center text-xl 2xl:text-2xl leading-8 tracking-widest">
                    You can contact our chapter using the contact methods below. Please do not call between school hours (8:00am-3:00pm). We'll get back to you as soon as possible!
                </span>
                <div className="flex flex-col gap-6 rounded-lg">
                    <div className="flex flex-col items-center">
                        <span className="block font-light font-montserrat text-md md:text-xl lg:text-xl leading-8 tracking-widest">
                            <FontAwesomeIcon icon={faEnvelope} className="mr-2 text-greyscale-800" />
                            contact@issaquahfccla.org
                        </span>
                        <span className="block font-light font-montserrat text-sm leading-8 tracking-widest">
                            Main chapter email
                        </span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="block font-light font-montserrat text-center text-xl 2xl:text-2xl leading-8 tracking-widest">
                            <FontAwesomeIcon icon={faPhone} className="mr-2 text-greyscale-800" />
                            (425) 837-6072
                        </span>
                        <span className="block font-light font-montserrat text-sm leading-8 tracking-widest">
                            Advisor's office phone
                        </span>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="block font-light font-montserrat text-center text-xl 2xl:text-2xl leading-8 tracking-widest">
                            <FontAwesomeIcon icon={faUser} className="mr-2 text-greyscale-800" />
                            Advisor - Mrs. Orton
                        </span>
                        <span className="block font-light font-montserrat text-sm leading-8 tracking-widest">
                            Our chapter advisor
                        </span>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Contact
