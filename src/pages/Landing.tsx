import type Lenis from "lenis"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"
import { Helmet, HelmetProvider } from "react-helmet-async"
import ImageGallery from "react-image-gallery"
import { Link } from "react-router-dom"

const images = [
    {
        original: "/imgs/landing/slide_1.jpg",
    },
    {
        original: "/imgs/landing/slide_2.jpg",
    },
    {
        original: "/imgs/landing/slide_3.jpg",
    },
    {
        original: "/imgs/landing/slide_4.jpg",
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
            { opacity: 0, y: 30 },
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
            <HelmetProvider>
                <Helmet>
                    <title>Home | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>

            <div className="mt-32 flex h-screen w-screen flex-col items-center justify-between lg:mt-10 lg:flex-row">
                <div className="h-[500px] w-4/5 lg:ml-24 lg:w-1/2" ref={titleLoad}>
                    <span className="font-museoSans text-5xl font-semibold leading-tight lg:text-6xl lg:leading-tight">
                        Issaquah High School FCCLA Chapter
                        {" "}
                        <br />
                        {" "}
                        Website
                    </span>
                    <span className="mt-6 block font-montserrat text-xl font-light leading-8 tracking-widest lg:ml-4 lg:mr-20">
                        Explore Issaquah High FCCLA, where students lead, grow, and create lasting impact. Learn more and get involved!
                    </span>
                </div>
                <div className="mt-8 w-4/5 lg:mt-0 lg:w-1/2">
                    <div className="mx-auto max-h-[550px] max-w-[550px] overflow-clip rounded-[42px] lg:m-0 lg:rounded-[62px]">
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

            <div className="mt-20 flex flex-col items-center justify-center lg:flex-row" ref={section1}>

                <div className="order-1 mt-8 w-4/5 lg:order-2 lg:w-1/2">
                    <span className="font-museoSans text-6xl font-semibold leading-tight">
                        So... What even is FCCLA?
                    </span>
                    <span className="mt-6 block w-auto font-montserrat text-xl font-light leading-8 tracking-widest lg:ml-4 lg:mr-20">
                        It’s a student-led organization focused on leadership, personal growth, and making a difference in your community!
                    </span>
                    <Link to="/fccla">
                        <button className="ml-4 mt-10 bg-fcclared-100 px-6 py-3 font-museoSans font-medium text-white transition-colors hover:bg-fcclared-200">
                            LEARN MORE
                        </button>
                    </Link>
                </div>

                <div className="order-2 mt-12 w-4/5 lg:order-1 lg:ml-20 lg:mt-0 lg:w-1/2">
                    <img
                        src="/imgs/landing/nationals.png"
                        className="mx-auto max-h-[550px] max-w-full rounded-[55px] object-cover lg:mx-0 lg:max-w-[550px]"
                        alt="FCCLA Meeting"
                    />
                </div>
            </div>

            <div className="mt-20 flex flex-col items-center justify-center lg:flex-row" ref={section2}>
                <div className="mt-8 w-4/5 lg:ml-24 lg:w-1/2">
                    <span className="font-museoSans text-6xl font-semibold leading-tight">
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
                        <button className="ml-4 mt-10 bg-fcclared-100 px-6 py-3 font-museoSans font-medium text-white transition-colors hover:bg-fcclared-200">
                            LEARN MORE
                        </button>
                    </Link>
                </div>
                <div className="mt-12 w-4/5 lg:mt-0 lg:w-1/2">
                    <img
                        src="/imgs/landing/volunteering.jpg"
                        className="mx-auto max-h-[550px] max-w-full rounded-[55px] object-cover lg:mx-0 lg:max-w-[550px]"
                        alt="FCCLA Meeting"
                    />
                </div>
            </div>

            <div className="mt-20 flex flex-col items-center justify-center lg:flex-row" ref={section3}>
                <div className="flex w-4/5 flex-col items-center gap-4 lg:w-1/2">
                    <span className="text-center font-museoSans text-6xl font-semibold leading-tight">
                        Interested in joining?
                    </span>
                    <span className="block text-center font-montserrat text-xl font-light leading-8 tracking-widest">
                        We are always looking for new members!
                    </span>
                    <button className="mt-2 w-fit bg-fcclared-100 px-6 py-3 font-museoSans font-medium text-white transition-colors hover:bg-fcclared-200">
                        JOIN NOW
                    </button>
                </div>
            </div>
        </>
    )
}

export default Landing
