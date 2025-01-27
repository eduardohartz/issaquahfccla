import type Lenis from "lenis"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"
import ImageGallery from "react-image-gallery"
import { Link } from "react-router"
import { faFacebookSquare, faInstagram } from "@fortawesome/free-brands-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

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
        gsap.fromTo(
            titleLoad.current,
            { opacity: 0, y: 80 },
            { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
        )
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
            <link rel="prefetch" href="/assets/imgs/chapter/slide_1.webp" />
            <title>Home | Issaquah FCCLA</title>
            <div className="w-full justify-center flex">
                <div className="mt-32 lg:mt-0 flex h-screen w-full flex-col items-center justify-center xl:mt-10 lg:flex-row lg:max-w-[85%] max-w-[95%]">
                    <div className="h-[500px] w-4/5 lg:w-1/2" ref={titleLoad}>
                        <span className="font-museo-sans text-5xl font-semibold leading-tight lg:text-6xl lg:leading-tight">
                            Issaquah High School FCCLA Chapter
                            {" "}
                            <br />
                            {" "}
                            Website
                        </span>
                        <span className="mt-6 block font-montserrat text-xl font-light leading-8 tracking-widest lg:ml-4 lg:mr-12">
                            Explore Issaquah High FCCLA, where students lead, grow, and create lasting impact. Learn more and get involved! Files for the STAR Event are available on the footer.
                        </span>
                    </div>
                    <div className="mt-8 w-4/5 lg:mt-0 lg:w-1/2 flex lg:justify-end justify-center">
                        <div className="max-h-[550px] max-w-[550px] overflow-clip rounded-[42px] lg:rounded-[62px]">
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

            <div className="mt-20 flex flex-col items-center justify-center lg:flex-row" ref={section1}>

                <div className="order-1 mt-8 w-4/5 lg:order-2 lg:w-1/2">
                    <span className="font-museo-sans text-6xl font-semibold leading-tight">
                        So... What even is FCCLA?
                    </span>
                    <span className="mt-6 block w-auto font-montserrat text-xl font-light leading-8 tracking-widest lg:ml-4 lg:mr-20">
                        FCCLA is a student-led organization focused on leadership, personal growth, and making a difference in your community!
                    </span>
                    <Link to="/fccla">
                        <button className="ml-4 mt-10 bg-fcclared-100 px-6 py-3 font-museo-sans font-medium text-white transition-colors hover:bg-fcclared-200 hover:cursor-pointer" aria-label="Learn More">
                            LEARN MORE
                        </button>
                    </Link>
                </div>

                <div className="order-2 mt-12 w-4/5 lg:order-1 lg:ml-20 lg:mt-0 lg:w-1/2">
                    <img
                        src="/assets/imgs/fccla/nationals.webp"
                        className="mx-auto max-h-[550px] max-w-full rounded-[55px] object-cover lg:mx-0 lg:max-w-[550px]"
                        alt="FCCLA Nationals 2024"
                    />
                </div>
            </div>

            <div className="mt-20 flex flex-col items-center justify-center lg:flex-row" ref={section2}>
                <div className="mt-8 w-4/5 lg:ml-24 lg:w-1/2">
                    <span className="font-museo-sans text-6xl font-semibold leading-tight">
                        FCCLA at
                        {" "}
                        <br />
                        {" "}
                        Issaquah High
                    </span>
                    <span className="mt-6 block font-montserrat text-xl font-light leading-8 tracking-widest lg:ml-4 lg:mr-20">
                        Our chapter stands out with a passionate community of leaders dedicated to making a difference. We take pride in our volunteering projects, strong teamwork, and commitment to personal and community growth!
                    </span>
                    <Link to="/about">
                        <button className="ml-4 mt-10 bg-fcclared-100 px-6 py-3 font-museo-sans font-medium text-white transition-colors hover:bg-fcclared-200 hover:cursor-pointer" aria-label="Learn More">
                            LEARN MORE
                        </button>
                    </Link>
                </div>
                <div className="mt-12 w-4/5 lg:mt-0 lg:w-1/2">
                    <img
                        src="/assets/imgs/chapter/volunteering1.webp"
                        className="mx-auto max-h-[550px] max-w-full rounded-[55px] object-cover lg:mx-0 lg:max-w-[550px]"
                        alt="IHS Chapter Volunteering"
                    />
                </div>
            </div>

            <div className="mt-20 flex flex-col items-center justify-center lg:flex-row" ref={section3}>
                <div className="flex w-4/5 flex-col items-center gap-4 lg:w-1/2">
                    <span className="text-center font-museo-sans text-6xl font-semibold leading-tight">
                        Interested in joining?
                    </span>
                    <span className="block text-center font-montserrat text-xl font-light leading-8 tracking-widest">
                        We are always looking for new members!
                    </span>
                    <Link to="/about#join">
                        <button className="mt-2 w-fit bg-fcclared-100 px-6 py-3 font-museo-sans font-medium text-white transition-colors hover:bg-fcclared-200 hover:cursor-pointer" aria-label="Join Now">
                            JOIN NOW
                        </button>
                    </Link>
                </div>
            </div>
            <div className="flex w-full items-center justify-center mt-16 gap-6">
                <div>
                    <a
                        href="https://www.instagram.com/issaquahfccla"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="flex items-center gap-2 text-xl font-montserrat font-medium text-charcoal"
                    >
                        <FontAwesomeIcon icon={faInstagram} size="2xl" />
                        Instagram
                    </a>
                </div>
                <div>
                    <a
                        href="https://www.facebook.com/issaquah.fccla"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="flex items-center gap-2 text-xl font-montserrat font-medium text-charcoal"
                    >
                        <FontAwesomeIcon icon={faFacebookSquare} size="2xl" />
                        Facebook
                    </a>
                </div>
                <div>
                    <a
                        href="https://groupme.com/join_group/102806035/9KEzZ6yP"
                        target="_blank"
                        rel="noreferrer noopener"
                        className="flex items-center gap-2 text-xl font-montserrat font-medium text-charcoal"
                    >
                        <img src="/assets/imgs/logos/groupme.svg" className="w-11" alt="Group Me Logo" />
                        GroupMe!
                    </a>
                </div>
            </div>
        </>
    )
}

export default Landing
