import { useEffect } from "react"
import { Link, useLocation } from "react-router"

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
            <title>What is FCCLA | Issaquah FCCLA</title>
            <div className="mt-40 flex h-screen w-screen flex-col items-center gap-14">
                <div className="flex w-[90%] flex-col items-center gap-4 lg:w-1/2">
                    <span className="text-center font-museo-sans text-6xl font-semibold leading-tight">
                        What is FCCLA
                    </span>
                    <span className="block text-center font-montserrat text-xl font-light leading-8 tracking-widest">
                        Family, Career and Community Leaders of America (FCCLA) is a national Career and Technical Student Organization! Learn more below.
                    </span>
                </div>
                <img src="/assets/imgs/fccla/students.webp" className="h-[350px] w-[90%] max-w-[1000px] rounded-3xl object-cover object-[50%_30%]" alt="FCCLA National Officers" />
            </div>

            <div className="mx-auto flex w-[90%] max-w-[1000px] flex-col items-center justify-center gap-16">

                <div className="flex flex-col gap-6" id="desc">
                    <span className="font-museo-sans text-5xl font-semibold leading-tight">
                        What FCCLA does
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        <a href="https://fcclainc.org" target="_blank" className="text-fcclared-100 underline transition-colors hover:text-fcclared-200">FCCLA</a> helps students connect classroom learning with real-world applications. FCCLA focuses on core skills like child development, sustainable living, career planning, and more! This is done through hands on projects and competitions. Not only that, FCCLA fosters leadership, teamwork, and community engagement by encouraging students to take active roles in their schools and communities.
                    </span>
                </div>
                <div className="flex flex-col gap-6" id="fcs">
                    <span className="font-museo-sans text-5xl font-semibold leading-tight">
                        Family and Consumer Sciences (FCS)
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        FCCLA is deeply rooted in <a href="https://www.aafcs.org/about/what-is-fcs" target="_blank" className="text-fcclared-100 underline transition-colors hover:text-fcclared-200">Family and Consumer Sciences</a> (FCS), which is a field dedicated to helping individuals develop practical skills that center on family, work, and community. FCS focuses on daily life skills, such as promoting well-being, building meaningful relationships, and managing resources. FCS helps people foster healthier life styles, and contribute to stronger families and communities. FCS Skills are essential for personal and professional success.
                    </span>
                </div>
                <div className="flex flex-col gap-6" id="benefits">
                    <span className="font-museo-sans text-5xl font-semibold leading-tight">
                        How FCCLA Helps
                        {" "}
                        <b className="underline">YOU</b>
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        Members of FCCLA gain access to various opportunities, including scholarships, awards, and national recognition programs. Participation in FCCLA enhances leadership, teamwork, and initiative, as well as critical thinking and problem solving. These are all essential skills many colleges and institutions look for in potential applicants. But FCCLA doesn't just boost your college applications, its a huge stepping stone to achieving your personal and professional goals.
                    </span>
                </div>
                <Link to="/about#join">
                    <button className="bg-fcclared-100 px-6 py-3 font-museo-sans font-medium text-white transition-colors hover:bg-fcclared-200 hover:cursor-pointer" aria-label="Learn How to Join">
                        LEARN HOW TO JOIN
                    </button>
                </Link>
            </div>
        </>
    )
}

export default FCCLA
