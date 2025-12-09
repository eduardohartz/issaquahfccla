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
            <div className="flex flex-col items-center gap-14 mt-40 w-screen h-screen">
                <div className="flex flex-col items-center gap-4 w-[90%] lg:w-1/2">
                    <span className="font-museo-sans font-semibold text-5xl lg:text-6xl 2xl:text-7xl text-center leading-tight">What is FCCLA</span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl text-center leading-8 tracking-widest">
                        Family, Career, and Community Leaders of America (FCCLA) is a national Career and Technical Student Organization! Learn more below.
                    </span>
                </div>
                <img
                    src="/assets/imgs/fccla/students.webp"
                    className="rounded-3xl w-[90%] 2xl:w-[65%] 3xl:w-[55%] xl:w-[60%] h-auto object-[50%_30%] object-cover md:aspect-1000/350"
                    alt="FCCLA National Officers"
                    title="FCCLA. FCCLA National Officers 2025. Fcclainc.org"
                />
            </div>

            <div className="flex flex-col justify-center items-center gap-16 mx-auto w-[90%] max-w-[1000px]">
                <div
                    className="flex flex-col gap-6"
                    id="desc"
                >
                    <span className="font-museo-sans font-semibold text-5xl 2xl:text-7xl leading-tight">What FCCLA does</span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                        <a
                            href="https://fcclainc.org"
                            target="_blank"
                            className="text-fcclared-100 hover:text-fcclared-200 underline transition-colors"
                            rel="noreferrer noopener"
                        >
                            FCCLA
                        </a>
                        {" "}
                        helps students connect classroom learning with real-world applications. FCCLA focuses on core skills like child development, sustainable living, career planning, and more! This is done
                        through hands-on projects and competitions. Not only that, FCCLA fosters leadership, teamwork, and community engagement by encouraging students to take active roles in their schools and
                        communities.
                    </span>
                </div>
                <div
                    className="flex flex-col gap-6"
                    id="fcs"
                >
                    <span className="font-museo-sans font-semibold text-5xl 2xl:text-7xl leading-tight">Family and Consumer Sciences (FCS)</span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                        FCCLA is deeply rooted in
                        {" "}
                        <a
                            href="https://www.aafcs.org/about/what-is-fcs"
                            target="_blank"
                            className="text-fcclared-100 hover:text-fcclared-200 underline transition-colors"
                            rel="noreferrer noopener"
                        >
                            Family and Consumer Sciences
                        </a>
                        {" "}
                        (FCS), which is a field dedicated to helping individuals develop practical skills that center on family, work, and community. FCS focuses on daily life skills, such as promoting
                        well-being, building meaningful relationships, and managing resources. FCS helps people foster healthier lifestyles, and contribute to stronger families and communities. In Washington,
                        some colleges that offer a degree FCS include Washington State University (
                        <a
                            href="https://hd.wsu.edu/ba-in-human-development/areas-of-study-certificates/family-and-consumer-sciences-teacher-certification/"
                            target="_blank"
                            className="text-fcclared-100 hover:text-fcclared-200 underline transition-colors"
                            rel="noreferrer noopener"
                        >
                            WSU
                        </a>
                        ), Central Washington University (
                        <a
                            href="https://www.cwu.edu/academics/family-consumer/"
                            target="_blank"
                            className="text-fcclared-100 hover:text-fcclared-200 underline transition-colors"
                            rel="noreferrer noopener"
                        >
                            CWU
                        </a>
                        ), and Seattle Pacific University (
                        <a
                            href="https://spu.edu/academics/college-of-arts-sciences/family-consumer-sciences"
                            target="_blank"
                            className="text-fcclared-100 hover:text-fcclared-200 underline transition-colors"
                            rel="noreferrer noopener"
                        >
                            SPU
                        </a>
                        ). This degree helps prepare individuals for careers in education, human services, and many other fields. FCS Skills are essential for personal and professional success.
                    </span>
                </div>
                <div
                    className="flex flex-col gap-6"
                    id="benefits"
                >
                    <span className="font-museo-sans font-semibold text-5xl 2xl:text-7xl leading-tight">
                        How FCCLA Helps
                        {" "}
                        <b className="underline">YOU</b>
                    </span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                        Members of FCCLA gain access to various opportunities, including scholarships, awards, and national recognition programs. Participation in FCCLA enhances leadership, teamwork, and
                        initiative, as well as critical thinking and problem-solving. These are all essential skills many colleges and institutions look for in potential applicants. But FCCLA doesn't just boost
                        your college applications, it's a huge stepping stone to achieving your personal and professional goals.
                    </span>
                </div>
                <Link to="/about#join">
                    <button
                        className="bg-fcclared-100 hover:bg-fcclared-200 px-6 2xl:px-8 py-3 2xl:py-4 font-museo-sans font-medium text-white transition-colors hover:cursor-pointer"
                        aria-label="Learn How to Join"
                    >
                        LEARN HOW TO JOIN
                    </button>
                </Link>
            </div>
        </>
    )
}

export default FCCLA
