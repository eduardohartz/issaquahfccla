import { faInstagram } from "@fortawesome/free-brands-svg-icons"
import { faEnvelope, faLocationDot } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

function Footer() {
    return (
        <div className="relative z-10 bg-charcoal shadow-sm mt-20 p-4 w-full h-auto lg:h-64 text-gray-300">
            {/* Main content columns */}
            <div className="flex lg:flex-row flex-col justify-between mt-4 mb-6 lg:mb-0 w-full">
                <div className="flex justify-center items-center mb-8 lg:mb-0 w-full lg:w-1/3">
                    <div className="flex flex-col items-start gap-4 lg:ml-24 px-4 lg:px-0 w-full max-w-sm">
                        <span className="font-bold font-tabletGothic text-xl">
                            Issaquah High School FCCLA
                        </span>
                        <span className="font-montserrat leading-relaxed">
                            Made for 2025 FCCLA Chapter Website STAR Event.
                            You can find the required PDF files to the right
                        </span>
                    </div>
                </div>
                <div className="flex justify-center mb-8 lg:mb-0 w-full lg:w-1/3">
                    <div className="flex flex-col gap-4">
                        <span className="font-bold font-tabletGothic text-xl">Required PDF Files</span>
                        <ul className="font-montserrat list-disc">
                            <li>
                                <a href="/PIP.pdf" className="hover:text-fcclared-100 underline transition-colors">
                                    Project Identification Page
                                </a>
                            </li>
                            <li>
                                <a href="/PPS.pdf" className="hover:text-fcclared-100 underline transition-colors">
                                    Planning Process Summary Page
                                </a>
                            </li>
                            <li>
                                <a href="/SFS.pdf" className="hover:text-fcclared-100 underline transition-colors">
                                    Evidence of Online Summary Form Submission
                                </a>
                            </li>
                            <li>
                                <a href="/workscited.pdf" className="hover:text-fcclared-100 underline transition-colors">
                                    Works Cited
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="flex justify-center items-center w-full lg:w-1/3">
                    <div className="items-center">
                        <div className="flex flex-col gap-4 font-montserrat">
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
            <div className="relative lg:bottom-6 lg:absolute lg:inset-x-10 flex lg:flex-row flex-col justify-between border-[#8f8f8f4a] pt-4 lg:pt-0 border-t border-solid">
                <div className="flex mt-3 ml-2 lg:ml-2 text-center lg:text-left">
                    <span className="text-gray-300 text-xs"> Issaquah High School FCCLA © 2025 licensed under CC BY-NC-ND 4.0</span>
                    <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/"><img src="https://i.creativecommons.org/l/by-nc-nd/4.0/80x15.png" className="mb-1 ml-1" /></a>
                </div>
                <div className="lg:text-right mt-3 mr-2 lg:mr-2 text-center">
                    <span className="text-gray-300 text-xs">
                        Made by
                        {" "}
                        <a href="https://eduardohartz.dev" target="_blank" className="underline">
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
