import { useEffect } from "react"
import { Helmet, HelmetProvider } from "react-helmet-async"
import { Link, useLocation } from "react-router-dom"

function FCCLA() {

    const location = useLocation()

    useEffect(() => {
        if (location.hash === "#desc") {
            const helpsSection = document.getElementById("desc")
            if (!helpsSection)
                return
            const elementTop = helpsSection.getBoundingClientRect().top + window.scrollY
            window.scrollTo({ top: elementTop - 120, behavior: "smooth" })
        }
        if (location.hash === "#fcs") {
            const helpsSection = document.getElementById("fcs")
            if (!helpsSection)
                return
            const elementTop = helpsSection.getBoundingClientRect().top + window.scrollY
            window.scrollTo({ top: elementTop - 120, behavior: "smooth" })
        }
        if (location.hash === "#benefits") {
            const helpsSection = document.getElementById("benefits")
            helpsSection?.scrollIntoView({ behavior: "smooth" })
        }
    }, [location])

    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>What is FCCLA | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
            <div className="flex flex-col items-center gap-14 mt-40 w-screen h-screen">
                <div className="flex flex-col items-center gap-4 w-[90%] lg:w-1/2">
                    <span className="font-museoSans font-semibold text-6xl text-center leading-tight">
                        What is FCCLA
                    </span>
                    <span className="block font-light font-montserrat text-center text-xl leading-8 tracking-widest">
                        Family, Career and Community Leaders of America (FCCLA) is a national Career and Technical Student Organization! Learn more below.
                    </span>
                </div>
                <img src="/imgs/fccla/students.jpg" className="rounded-3xl w-[90%] max-w-[1000px] h-[350px] object-[50%_30%] object-cover" alt="FCCLA nationals 2024" />
            </div>

            <div className="flex flex-col justify-center items-center gap-16 mx-auto w-[90%] max-w-[1000px]">

                <div className="flex flex-col gap-6" id="desc">
                    <span className="font-museoSans font-semibold text-5xl leading-tight">
                        What FCCLA does
                    </span>
                    <span className="block font-light font-montserrat text-xl leading-8 tracking-widest">
                        FCCLA helps students connect classroom learning with real-world applications. FCCLA focuses on core skills like child development, sustainable living, career planning, and more! This is done through hands on projects and competitions. Not only that, FCCLA fosters leadership, teamwork, and community engagement by encouraging students to take active roles in their schools and communities.
                    </span>
                </div>
                <div className="flex flex-col gap-6" id="fcs">
                    <span className="font-museoSans font-semibold text-5xl leading-tight">
                        Family and Consumer Sciences
                    </span>
                    <span className="block font-light font-montserrat text-xl leading-8 tracking-widest">
                        FCCLA is deeply rooted in Family and Consumer Sciences (FCS), which is a field dedicated to helping individuals develop practical skills that center on family, work, and community. FCS focuses on daily life skills, such as promoting well-being, building meaningful relationships, and managing resources. FCS helps people foster healthier life styles, and contribute to stronger families and communities.
                    </span>
                </div>
                <div className="flex flex-col gap-6" id="benefits">
                    <span className="font-museoSans font-semibold text-5xl leading-tight">
                        How FCCLA Helps
                        {" "}
                        <b className="underline">YOU</b>
                    </span>
                    <span className="block font-light font-montserrat text-xl leading-8 tracking-widest">
                        FCCLA is deeply rooted in Family and Consumer Sciences (FCS), which is a field dedicated to helping individuals develop practical skills that center on family, work, and community. FCS focuses on daily life skills, such as promoting well-being, building meaningful relationships, and managing resources. FCS helps people foster healthier life styles, and contribute to stronger families and communities.
                    </span>
                </div>
                <Link to="/about#join">
                    <button className="bg-fcclared-100 hover:bg-fcclared-200 px-6 py-3 font-medium font-museoSans text-white transition-colors">
                        LEARN HOW TO JOIN
                    </button>
                </Link>
            </div>
        </>
    )
}

export default FCCLA
