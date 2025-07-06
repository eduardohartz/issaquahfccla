import type Lenis from "lenis"
import { faFacebookSquare, faInstagram } from "@fortawesome/free-brands-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"
import ImageGallery from "react-image-gallery"
import { Link } from "react-router"

const images = [
    {
        original: "/assets/imgs/chapter/slide_1.webp",
        originalAlt: "FCCLA Fall Conference 2024",
    },
    {
        original: "/assets/imgs/chapter/slide_2.webp",
        originalAlt: "FCCLA Fall Conference 2024",
    },
    {
        original: "/assets/imgs/chapter/slide_3.webp",
        originalAlt: "Volunteering at the Issaquah High",
    },
    {
        original: "/assets/imgs/chapter/slide_4.webp",
        originalAlt: "Member working on their project",
    },
]

interface LandingProps {
    lenis: Lenis
}

function Landing({ lenis }: LandingProps) {
    const section1 = useRef<HTMLDivElement | null>(null)
    const section2 = useRef<HTMLDivElement | null>(null)
    const section3 = useRef<HTMLDivElement | null>(null)
    const titleLoad = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        gsap.fromTo(titleLoad.current, { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" })
    }, [])

    useEffect(() => {
        function raf(time: number) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }
        requestAnimationFrame(raf)

        gsap.registerPlugin(ScrollTrigger)
        ScrollTrigger.defaults({ scroller: window })

        const animateSection = (target: HTMLElement | null) => {
            if (!target)
                return
            gsap.fromTo(
                target,
                { opacity: 0, y: 75 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: target,
                        start: "top 80%",
                    },
                },
            )
        }

        animateSection(section1.current)
        animateSection(section2.current)
        animateSection(section3.current)

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill())
        }
    }, [lenis])

    return (
        <>
            <link
                rel="prefetch"
                href="/assets/imgs/chapter/slide_1.webp"
            />
            <title>Home | Issaquah FCCLA</title>
            <div className="flex justify-center mt-40 lg:mt-5 w-full">
                <div className="flex lg:flex-row flex-col justify-center items-center w-full max-w-[95%] lg:max-w-[85%] h-screen">
                    <div
                        className="w-4/5 lg:w-1/2 h-fit"
                        ref={titleLoad}
                    >
                        <span className="font-museo-sans font-semibold text-5xl lg:text-6xl 2xl:text-7xl leading-tight lg:leading-tight">Issaquah High School FCCLA Chapter Website</span>
                        <span className="block mt-6 lg:mr-12 lg:ml-4 font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                            Explore Issaquah High FCCLA, where students lead, grow, and create lasting impact. Learn more and get involved! Files for the STAR Event are available on the footer.
                        </span>
                    </div>
                    <div className="flex justify-center lg:justify-end mt-10 lg:mt-0 sm:px-0 lg:px-0 lg:w-1/2">
                        <div className="rounded-[42px] lg:rounded-[62px] w-[90%] 2xl:w-[80%] 3xl:w-[70%] overflow-clip">
                            <ImageGallery
                                items={images}
                                showThumbnails={false}
                                showFullscreenButton={false}
                                showPlayButton={false}
                                showBullets={true}
                                autoPlay={true}
                                showNav={false}
                                showIndex={false}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div
                className="flex lg:flex-row flex-col justify-between items-center mx-auto mt-38 lg:mt-10 w-full max-w-[95%] lg:max-w-[85%]"
                ref={section1}
            >
                <div className="lg:self-start order-2 lg:order-1 mt-12 lg:mt-0 lg:w-1/2">
                    <img
                        src="/assets/imgs/fccla/nationals.webp"
                        className="mx-auto lg:mx-0 rounded-[55px] w-[90%] 2xl:w-[80%] 3xl:w-[70%] object-cover"
                        alt="FCCLA Nationals 2024"
                        title="FCCLA. FCCLA Nationals 2024. Facebook"
                    />
                </div>

                <div className="flex justify-end lg:self-center order-1 lg:order-2 mt-8 w-4/5 lg:w-1/2">
                    <div className="w-fit">
                        <img
                            src="/assets/imgs/logos/fcclalogo.webp"
                            className="mb-4 w-auto h-20"
                            alt="FCCLA Logo"
                        />
                        <span className="font-museo-sans font-semibold text-5xl lg:text-6xl 2xl:text-7xl leading-tight">So... What even is FCCLA?</span>
                        <span className="block mt-6 w-auto font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                            FCCLA is a student-led organization focused on leadership, personal growth, and making a difference in your community!
                        </span>
                        <Link to="/fccla">
                            <button
                                className="bg-fcclared-100 hover:bg-fcclared-200 mt-10 px-6 2xl:px-8 py-3 2xl:py-4 font-museo-sans font-medium text-white transition-colors hover:cursor-pointer"
                                aria-label="Learn More"
                            >
                                LEARN MORE
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            <div
                className="flex lg:flex-row flex-col justify-between items-center mx-auto mt-38 w-full max-w-[95%] lg:max-w-[85%]"
                ref={section2}
            >
                <div className="lg:self-center order-1 lg:order-1 lg:mr-auto w-4/5 lg:w-1/2">
                    <img
                        src="/assets/imgs/logos/ihslogo1.webp"
                        className="mb-4 w-auto h-20"
                        alt="IHS Logo"
                    />
                    <span className="font-museo-sans font-semibold text-5xl lg:text-6xl 2xl:text-7xl leading-tight">
                        FCCLA at
                        {" "}
                        <br />
                        {" "}
                        Issaquah High
                    </span>
                    <span className="block mt-6 font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                        Our chapter stands out with a passionate community of leaders dedicated to making a difference. We take pride in our volunteering projects, strong teamwork, and commitment to personal and
                        community growth!
                    </span>
                    <Link to="/about">
                        <button
                            className="bg-fcclared-100 hover:bg-fcclared-200 mt-10 px-6 2xl:px-8 py-3 2xl:py-4 font-museo-sans font-medium text-white transition-colors hover:cursor-pointer"
                            aria-label="Learn More"
                        >
                            LEARN MORE
                        </button>
                    </Link>
                </div>
                <div className="flex lg:justify-end lg:self-center order-2 lg:order-2 mt-12 lg:w-1/2">
                    <img
                        src="/assets/imgs/chapter/volunteering1.webp"
                        className="mx-auto lg:mx-0 rounded-[55px] w-[90%] 2xl:w-[80%] 3xl:w-[70%] object-cover"
                        alt="IHS Chapter Volunteering"
                    />
                </div>
            </div>

            <div
                className="flex lg:flex-row flex-col justify-center items-center mt-20"
                ref={section3}
            >
                <div className="flex flex-col items-center gap-4 w-4/5 lg:w-1/2">
                    <span className="font-museo-sans font-semibold text-5xl lg:text-6xl 2xl:text-7xl text-center leading-tight">Interested in joining?</span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl text-center leading-8 tracking-widest">We are always looking for new members!</span>
                    <Link to="/about#join">
                        <button
                            className="bg-fcclared-100 hover:bg-fcclared-200 mt-2 px-6 2xl:px-8 py-3 2xl:py-4 w-fit font-museo-sans font-medium text-white transition-colors hover:cursor-pointer"
                            aria-label="Join Now"
                        >
                            JOIN NOW
                        </button>
                    </Link>
                </div>
            </div>
            <div className="flex md:flex-row flex-col justify-center items-center gap-6 mt-16 w-full">
                <div>
                    <a
                        href="https://www.instagram.com/issaquahfccla"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="flex items-center gap-2 font-montserrat font-medium text-charcoal text-xl"
                    >
                        <FontAwesomeIcon
                            icon={faInstagram}
                            size="2xl"
                        />
                        Instagram
                    </a>
                </div>
                <div>
                    <a
                        href="https://www.facebook.com/issaquah.fccla"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="flex items-center gap-2 font-montserrat font-medium text-charcoal text-xl"
                    >
                        <FontAwesomeIcon
                            icon={faFacebookSquare}
                            size="2xl"
                        />
                        Facebook
                    </a>
                </div>
                <div
                    className="flex items-center gap-2 font-montserrat font-medium text-charcoal text-xl hover:cursor-pointer"
                    aria-label="To join the GroupMe, come to a meeting."
                    title="To join the GroupMe, come to a meeting."
                    onClick={() => alert("To join the GroupMe, come to a meeting.")}
                >
                    <img
                        src="/assets/imgs/logos/groupme.svg"
                        className="w-11"
                        alt="Group Me Logo"
                    />
                    GroupMe!
                </div>
            </div>
        </>
    )
}

export default Landing
