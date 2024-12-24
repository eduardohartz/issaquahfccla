import { faInstagram } from "@fortawesome/free-brands-svg-icons"
import { faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

function Footer() {
    return (
        <>
            <div className="relative z-10 h-64 w-full bg-charcoal p-4 text-gray-300 shadow">
                <div className="flex w-full items-center justify-between">
                    <div className="ml-16 mt-8 flex w-1/3 items-center">
                        <div className="flex items-center gap-10">
                            <img src="/imgs/fcclalogo.png" className="h-28 w-auto"></img>
                            <img src="/imgs/ihslogo.png" className="h-20 w-auto"></img>
                        </div>
                    </div>
                    <div className="flex w-1/3 items-center">
                        <div className="items-center">
                            <div className="ml-2 mt-4 flex flex-col gap-4 font-montserrat">
                                <a href="https://www.instagram.com/issaquahfccla/" target="_blank" rel="noreferrer noopener" className="flex items-center gap-2">
                                    <FontAwesomeIcon icon={faInstagram} size="2x" />
                                    Instagram
                                </a>
                                <a href="https://www.instagram.com/issaquahfccla/" target="_blank" rel="noreferrer noopener" className="flex items-center gap-2">
                                    <FontAwesomeIcon icon={faLocationDot} size="2x" />
                                    Issaquah High School, 98029
                                </a>
                                <a href="https://www.instagram.com/issaquahfccla/" target="_blank" rel="noreferrer noopener" className="flex items-center gap-2">
                                    <FontAwesomeIcon icon={faPhone} size="2x" />
                                    (206) 555-1234
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="flex w-1/3 items-center justify-center">
                    </div>
                </div>
                <div className="absolute inset-x-10 bottom-6 flex justify-between border-t border-solid border-[#8f8f8f4a]">
                    <div className="ml-2 mt-3">
                        <span className="text-xs text-gray-300">© 2024 Issaquah High School FCCLA</span>
                    </div>
                    <div className="mr-2 mt-3">
                        <span className="text-xs text-gray-300">
                            Made by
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
