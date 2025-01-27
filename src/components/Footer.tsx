import { faInstagram } from "@fortawesome/free-brands-svg-icons"
import { faEnvelope, faLocationDot } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

function Footer() {
    return (
        <div className="relative z-10 mt-20 h-auto w-full bg-charcoal p-4 text-gray-300 shadow-sm lg:h-64">
            {/* Main content columns */}
            <div className="mb-6 mt-4 flex w-full flex-col justify-between lg:mb-0 lg:flex-row">
                <div className="mb-8 flex w-full items-center justify-center lg:mb-0 lg:w-1/3">
                    <div className="flex w-full max-w-sm flex-col items-start gap-4 px-4 lg:ml-24 lg:px-0">
                        <span className="font-tabletGothic text-xl font-bold">
                            Issaquah High School FCCLA
                        </span>
                        <span className="font-montserrat leading-relaxed">
                            Made for 2025 FCCLA Chapter Website STAR Event.
                            You can find the required PDF files to the right
                        </span>
                    </div>
                </div>
                <div className="mb-8 flex w-full justify-center lg:mb-0 lg:w-1/3">
                    <div className="flex flex-col gap-4">
                        <span className="font-tabletGothic text-xl font-bold">Required PDF Files</span>
                        <ul className="list-disc font-montserrat">
                            <li>
                                <a href="/ProjectIdentificationPage.pdf" className="underline transition-colors hover:text-fcclared-100">
                                    Project Identification Page
                                </a>
                            </li>
                            <li>
                                <a href="/PPS.pdf" className="underline transition-colors hover:text-fcclared-100">
                                    Planning Process Summary Page
                                </a>
                            </li>
                            <li>
                                <a href="/PPS.pdf" className="underline transition-colors hover:text-fcclared-100">
                                    Evidence of Online Summary Form Submission
                                </a>
                            </li>
                            <li>
                                <a href="/workscited.pdf" className="underline transition-colors hover:text-fcclared-100">
                                    Works Cited
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="flex w-full items-center justify-center lg:w-1/3">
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
            <div className="relative flex flex-col justify-between border-t border-solid border-[#8f8f8f4a] pt-4 lg:absolute lg:inset-x-10 lg:bottom-6 lg:flex-row lg:pt-0">
                <div className="ml-2 mt-3 text-center lg:ml-2 lg:text-left">
                    <span className="text-xs text-gray-300">© 2025 Issaquah High School FCCLA</span>
                </div>
                <div className="mr-2 mt-3 text-center lg:mr-2 lg:text-right">
                    <span className="text-xs text-gray-300">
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
