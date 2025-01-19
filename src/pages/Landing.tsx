import type Lenis from "lenis"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"
import { Helmet, HelmetProvider } from "react-helmet-async"
import ImageGallery from "react-image-gallery"
import { Link } from "react-router-dom"

const images = [
    {
        original: "/imgs/ourchapter/slide_1.jpg",
    },
    {
        original: "/imgs/ourchapter/slide_2.jpg",
    },
    {
        original: "/imgs/ourchapter/slide_3.jpg",
    },
    {
        original: "/imgs/ourchapter/slide_4.jpg",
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

            <div className="flex lg:flex-row flex-col justify-between items-center mt-32 lg:mt-10 w-screen h-screen">
                <div className="lg:ml-24 w-4/5 lg:w-1/2 h-[500px]" ref={titleLoad}>
                    <span className="font-museoSans font-semibold text-5xl lg:text-6xl leading-tight lg:leading-tight">
                        Issaquah High School FCCLA Chapter
                        {" "}
                        <br />
                        {" "}
                        Website
                    </span>
                    <span className="block mt-6 lg:mr-20 lg:ml-4 font-light font-montserrat text-xl leading-8 tracking-widest">
                        Explore Issaquah High FCCLA, where students lead, grow, and create lasting impact. Learn more and get involved!
                    </span>
                </div>
                <div className="mt-8 lg:mt-0 w-4/5 lg:w-1/2">
                    <div className="lg:m-0 mx-auto rounded-[42px] lg:rounded-[62px] max-w-[550px] max-h-[550px] overflow-clip">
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

            <div className="flex lg:flex-row flex-col justify-center items-center mt-20" ref={section1}>

                <div className="order-1 lg:order-2 mt-8 w-4/5 lg:w-1/2">
                    <span className="font-museoSans font-semibold text-6xl leading-tight">
                        So... What even is FCCLA?
                    </span>
                    <span className="block mt-6 lg:mr-20 lg:ml-4 w-auto font-light font-montserrat text-xl leading-8 tracking-widest">
                        It’s a student-led organization focused on leadership, personal growth, and making a difference in your community!
                    </span>
                    <Link to="/fccla">
                        <button className="bg-fcclared-100 hover:bg-fcclared-200 mt-10 ml-4 px-6 py-3 font-medium font-museoSans text-white transition-colors">
                            LEARN MORE
                        </button>
                    </Link>
                </div>

                <div className="order-2 lg:order-1 mt-12 lg:mt-0 lg:ml-20 w-4/5 lg:w-1/2">
                    <img
                        src="/imgs/fccla/nationals.png"
                        className="mx-auto lg:mx-0 rounded-[55px] max-w-full lg:max-w-[550px] max-h-[550px] object-cover"
                        alt="FCCLA Meeting"
                    />
                </div>
            </div>

            <div className="flex lg:flex-row flex-col justify-center items-center mt-20" ref={section2}>
                <div className="mt-8 lg:ml-24 w-4/5 lg:w-1/2">
                    <span className="font-museoSans font-semibold text-6xl leading-tight">
                        FCCLA at
                        {" "}
                        <br />
                        {" "}
                        Issaquah High
                    </span>
                    <span className="block mt-6 lg:mr-20 lg:ml-4 font-light font-montserrat text-xl leading-8 tracking-widest">
                        Our chapter stands out with a passionate community of leaders dedicated to making a difference. We take pride in our volunteering projects, strong teamwork, and commitment to personal and community growth!
                    </span>
                    <Link to="/about">
                        <button className="bg-fcclared-100 hover:bg-fcclared-200 mt-10 ml-4 px-6 py-3 font-medium font-museoSans text-white transition-colors">
                            LEARN MORE
                        </button>
                    </Link>
                </div>
                <div className="mt-12 lg:mt-0 w-4/5 lg:w-1/2">
                    <img
                        src="/imgs/ourchapter/volunteering1.jpg"
                        className="mx-auto lg:mx-0 rounded-[55px] max-w-full lg:max-w-[550px] max-h-[550px] object-cover"
                        alt="FCCLA Meeting"
                    />
                </div>
            </div>

            <div className="flex lg:flex-row flex-col justify-center items-center mt-20" ref={section3}>
                <div className="flex flex-col items-center gap-4 w-4/5 lg:w-1/2">
                    <span className="font-museoSans font-semibold text-6xl text-center leading-tight">
                        Interested in joining?
                    </span>
                    <span className="block font-light font-montserrat text-center text-xl leading-8 tracking-widest">
                        We are always looking for new members!
                    </span>
                    <Link to={"/about#join"}>
                        <button className="bg-fcclared-100 hover:bg-fcclared-200 mt-2 px-6 py-3 w-fit font-medium font-museoSans text-white transition-colors">
                            JOIN NOW
                        </button>
                    </Link>
                </div>
            </div>
        </>
    )
}

export default Landing
