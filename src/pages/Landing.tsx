import { useEffect, useRef } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async"
import ImageGallery from "react-image-gallery"
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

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
    lenis: Lenis;
}

function Landing({ lenis }: LandingProps) {

    const section1 = useRef<HTMLDivElement | null>(null);
    const section2 = useRef<HTMLDivElement | null>(null);
    const section3 = useRef<HTMLDivElement | null>(null);
    const titleLoad = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        gsap.fromTo(
            titleLoad.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
        );
    }, []);

    useEffect(() => {
        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.defaults({ scroller: window });

        const animateSection = (target: HTMLElement | null) => {
            if (!target) return;
            gsap.fromTo(
                target,
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: target,
                        start: "top 80%",
                    },
                }
            );
        };

        animateSection(section1.current);
        animateSection(section2.current);
        animateSection(section3.current);

        return () => {
            ScrollTrigger.getAll().forEach((t) => t.kill());
        };
    }, []);

    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>Home | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
            <div className="flex justify-between items-center mt-10 w-screen h-screen">
                <div className="ml-24 w-1/2 h-[500px]" ref={titleLoad}>
                    <span className="font-museoSans font-semibold text-6xl leading-tight">
                        Issaquah High School FCCLA Chapter <br /> Website
                    </span>
                    <span className="block mt-6 mr-20 ml-4 font-light font-montserrat text-xl leading-8 tracking-widest">
                        Explore Issaquah High FCCLA, where students lead, grow, and create lasting impact. Learn more and get involved!
                    </span>
                </div>
                <div className="w-1/2">
                    <div className="rounded-[62px] max-w-[550px] max-h-[550px] overflow-clip">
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
            <div className="flex flex-col justify-center items-center mt-20" ref={section1}>
                <div className="flex w-full">
                    <div className="ml-20 w-1/2">
                        <img src="/imgs/landing/nationals.png" className="rounded-[62px] w-[550px] h-[550px] object-cover" alt="FCCLA Meeting" />
                    </div>
                    <div className="mt-8 w-1/2">
                        <span className="font-museoSans font-semibold text-6xl leading-tight">
                            So... What even is FCCLA?
                        </span>
                        <span className="block mt-6 mr-20 ml-4 font-light font-montserrat text-xl leading-8 tracking-widest">
                            It’s a student-led organization focused on leadership, personal growth, and making a difference in your community!
                        </span>
                        <button className="bg-fcclared-100 hover:bg-fcclared-200 mt-10 ml-4 px-6 py-3 font-medium font-museoSans text-white transition-colors">
                            LEARN MORE
                        </button>
                    </div>
                </div>
            </div>
            <div className="flex flex-col justify-center items-center mt-20" ref={section2}>
                <div className="flex w-full">
                    <div className="mt-8 ml-24 w-1/2">
                        <span className="font-museoSans font-semibold text-6xl leading-tight">
                            FCCLA at <br /> Issaquah High
                        </span>
                        <span className="block mt-6 mr-20 ml-4 font-light font-montserrat text-xl leading-8 tracking-widest">
                            Our chapter stands out with a passionate community of leaders dedicated to making a difference. We take pride in our volunteering projects, strong teamwork, and commitment to personal and community growth!
                        </span>
                        <button className="bg-fcclared-100 hover:bg-fcclared-200 mt-10 ml-4 px-6 py-3 font-medium font-museoSans text-white transition-colors">
                            LEARN MORE
                        </button>
                    </div>
                    <div className="w-1/2">
                        <img src="/imgs/landing/volunteering.jpg" className="rounded-[62px] w-[550px] h-[550px] object-cover" alt="FCCLA Meeting" />
                    </div>
                </div>
            </div>
            <div className="flex flex-col justify-center items-center mt-20" ref={section3}>
                <div className="flex flex-col items-center gap-4">
                    <span className="font-museoSans font-semibold text-6xl leading-tight">
                        Interested in joining?
                    </span>
                    <span className="block font-light font-montserrat text-center text-xl leading-8 tracking-widest">
                        We are always looking for new members!
                    </span>
                    <button className="bg-fcclared-100 hover:bg-fcclared-200 mt-2 px-6 py-3 w-fit font-medium font-museoSans text-white transition-colors">
                        JOIN NOW
                    </button>
                </div>
            </div>
        </>
    )
}

export default Landing
