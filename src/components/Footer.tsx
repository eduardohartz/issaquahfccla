import { faInstagram } from "@fortawesome/free-brands-svg-icons"
import { faEnvelope, faLocationDot } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

function Footer() {
    return (
        <div className="relative z-10 bg-charcoal shadow-sm mt-20 p-4 w-full text-gray-300">
            {/* Main content columns */}
            <div className="flex lg:flex-row flex-col justify-between mt-6 w-full">
                <div className="flex justify-center items-center mb-8 lg:mb-0 w-full lg:w-1/3">
                    <div className="flex flex-col items-start gap-4 px-4 lg:px-0 w-full lg:max-w-[80%]">
                        <span className="font-bold font-tabletGothic text-xl xl:text-2xl">
                            Issaquah High School FCCLA
                        </span>
                        <span className="font-montserrat xl:text-lg leading-relaxed">
                            Made for 2025 FCCLA Chapter Website STAR Event.
                            You can find the required PDF files to the right
                        </span>
                    </div>
                </div>
                <div className="flex justify-center mb-8 lg:mb-0 w-full lg:w-1/3">
                    <div className="flex flex-col gap-4 px-4">
                        <span className="font-bold font-tabletGothic text-xl xl:text-2xl">Required PDF Files</span>
                        <ul className="ml-4 w-full font-montserrat xl:text-lg list-disc">
                            <li className="w-fit">
                                <a href="/PIP.pdf" className="hover:text-fcclared-100 underline transition-colors" target="_blank">
                                    Project Identification Page
                                </a>
                            </li>
                            <li className="w-fit">
                                <a href="/PPS.pdf" className="hover:text-fcclared-100 underline transition-colors" target="_blank">
                                    Planning Process Summary Page
                                </a>
                            </li>
                            <li className="w-fit">
                                <a href="/SFS.pdf" className="hover:text-fcclared-100 underline transition-colors" target="_blank">
                                    Evidence of Online Summary Form Submission
                                </a>
                            </li>
                            <li className="w-fit">
                                <a href="/workscited.pdf" className="hover:text-fcclared-100 underline transition-colors" target="_blank">
                                    Works Cited
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="flex justify-center items-center w-full lg:w-1/3">
                    <div className="items-center">
                        <div className="flex flex-col gap-4 font-montserrat xl:text-lg">
                            <a
                                href="https://www.instagram.com/issaquahfccla/"
                                target="_blank"
                                rel="noreferrer noopener"
                                className="flex items-center gap-2"
                            >
                                <FontAwesomeIcon icon={faInstagram} size="xl" />
                                @issaquahfccla
                            </a>
                            <a
                                href="https://maps.app.goo.gl/4ob8ZBWbBvPAoWKKA"
                                target="_blank"
                                rel="noreferrer noopener"
                                className="flex items-center gap-2"
                            >
                                <FontAwesomeIcon icon={faLocationDot} size="xl" className="mr-1" />
                                Issaquah High School, WA
                            </a>
                            <a
                                href="mailto:contact@issaquahfccla.org"
                                target="_blank"
                                rel="noreferrer noopener"
                                className="flex items-center gap-2"
                            >
                                <FontAwesomeIcon icon={faEnvelope} size="lg" className="mr-[2px]" />
                                contact@issaquahfccla.org
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            {/* Footer bottom bar */}
            <div className="flex lg:flex-row flex-col justify-between border-[#8f8f8f4a] lg:mx-5 mt-10 border-t border-solid text-xs xl:text-sm">
                <div className="flex lg:flex-row flex-col items-center gap-2 mt-3 lg:ml-3 text-center lg:text-left">
                    <span className="text-gray-300"> Issaquah High School FCCLA © 2025 licensed under CC BY-NC-ND 4.0</span>
                    <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noreferrer noopener"><img src="https://i.creativecommons.org/l/by-nc-nd/4.0/80x15.png" /></a>
                </div>
                <div className="lg:text-right mt-3 lg:mr-3 text-center">
                    <span className="text-gray-300">
                        Made by
                        {" "}
                        <a href="https://eduardohartz.dev" target="_blank" className="underline" rel="noreferrer noopener">
                            Eduardo Hartz
                        </a>
                        {" "}
                        • Designed in Figma • Built with React
                    </span>
                </div>
            </div>
        </div>
    )
}

export default Footer
