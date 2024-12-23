import { faInstagram } from "@fortawesome/free-brands-svg-icons"
import { faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

function Footer() {
    return (
        <>
            <div className="z-10 h-64 w-full bg-charcoal p-4 text-gray-300 shadow relative">
                <div className="flex w-full items-center justify-between">
                    <div className="flex items-center w-1/3 mt-8 ml-16">
                        <div className="flex gap-10 items-center">
                            <img src="/imgs/fcclalogo.png" className="h-28 w-auto"></img>
                            <img src="/imgs/ihslogo.png" className="h-20 w-auto"></img>
                        </div>
                    </div>
                    <div className="flex items-center w-1/3">
                        <div className="items-center">
                            <div className="flex flex-col gap-4 ml-2 mt-4 font-montserrat">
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
                    <div className="justify-center flex items-center w-1/3">
                    </div>
                </div>
                <div className="flex justify-between border-t-[1px] border-[#8f8f8f4a] border-solid left-10 right-10 absolute bottom-6">
                    <div className="mt-3 ml-2">
                        <span className="text-xs text-gray-300">© 2024 Issaquah High School FCCLA</span>
                    </div>
                    <div className="mt-3 mr-2">
                        <span className="text-xs text-gray-300">Made by <a href="https://eduardohartz.dev" target="_blank" className="underline">Eduardo Hartz</a></span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer
