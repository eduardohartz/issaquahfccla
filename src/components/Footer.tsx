import { faInstagram } from "@fortawesome/free-brands-svg-icons"
import { faEnvelope, faLocationDot } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

function Footer() {
    return (
        <>
            <div className="relative z-10 bg-charcoal shadow mt-20 p-4 w-full h-64 text-gray-300">
                <div className="flex justify-between mt-8 w-full">
                    <div className="flex justify-center items-center ml-24 w-1/3">
                        <div className="flex flex-col gap-4">
                            <span className="font-bold font-tabletGothic text-xl">Issaquah High School FCCLA</span>
                            <span className="pr-20 font-montserrat">
                                Made for FCCLA Chapter Website STAR Event 2025.
                                You can find the required PDF files to the right
                            </span>
                        </div>
                    </div>
                    <div className="flex justify-center w-1/3">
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
                            </ul>
                        </div>
                    </div>
                    <div className="flex justify-center items-center w-1/3">
                        <div className="items-center">
                            <div className="flex flex-col gap-4 font-montserrat">
                                <a href="https://www.instagram.com/issaquahfccla/" target="_blank" rel="noreferrer noopener" className="flex items-center gap-2">
                                    <FontAwesomeIcon icon={faInstagram} size="xl" />
                                    @issaquahfccla
                                </a>
                                <a href="https://maps.app.goo.gl/4ob8ZBWbBvPAoWKKA" target="_blank" rel="noreferrer noopener" className="flex items-center gap-2">
                                    <FontAwesomeIcon icon={faLocationDot} size="xl" className="mr-1" />
                                    Issaquah High School, WA
                                </a>
                                <a href="mailto:contact@issaquahfccla.org" target="_blank" rel="noreferrer noopener" className="flex items-center gap-2">
                                    <FontAwesomeIcon icon={faEnvelope} size="lg" className="mr-[2px]" />
                                    contact@issaquahfccla.org
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bottom-6 absolute inset-x-10 flex justify-between border-[#8f8f8f4a] border-t border-solid">
                    <div className="mt-3 ml-2">
                        <span className="text-gray-300 text-xs">© 2025 Issaquah High School FCCLA</span>
                    </div>
                    <div className="mt-3 mr-2">
                        <span className="text-gray-300 text-xs">
                            Made by
                            {" "}
                            <a href="https://eduardohartz.dev" target="_blank" className="underline">Eduardo Hartz</a>
                            {" "}
                            &#x2022; Designed in Figma &#x2022; Build with React
                        </span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer
