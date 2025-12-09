import { useEffect } from "react"
import { Link, useLocation } from "react-router"

function About() {
    const location = useLocation()

    useEffect(() => {
        if (location.hash === "#who") {
            const helpsSection = document.getElementById("who")
            if (!helpsSection)
                return
            const elementTop = helpsSection.getBoundingClientRect().top + window.scrollY
            window.scrollTo({ top: elementTop - 120, behavior: "smooth" })
        }
        if (location.hash === "#what") {
            const helpsSection = document.getElementById("what")
            if (!helpsSection)
                return
            const elementTop = helpsSection.getBoundingClientRect().top + window.scrollY
            window.scrollTo({ top: elementTop - 120, behavior: "smooth" })
        }
        if (location.hash === "#pow") {
            const helpsSection = document.getElementById("pow")
            if (!helpsSection)
                return
            const elementTop = helpsSection.getBoundingClientRect().top + window.scrollY
            window.scrollTo({ top: elementTop - 120, behavior: "smooth" })
        }
        if (location.hash === "#why") {
            const helpsSection = document.getElementById("why")
            if (!helpsSection)
                return
            const elementTop = helpsSection.getBoundingClientRect().top + window.scrollY
            window.scrollTo({ top: elementTop - 120, behavior: "smooth" })
        }
        if (location.hash === "#join") {
            const helpsSection = document.getElementById("join")
            if (!helpsSection)
                return
            const elementTop = helpsSection.getBoundingClientRect().top + window.scrollY
            window.scrollTo({ top: elementTop - 120, behavior: "smooth" })
        }
    }, [location])

    return (
        <>
            <title>About Us | Issaquah FCCLA</title>
            <div className="flex flex-col items-center gap-14 mt-40 w-screen h-screen">
                <div className="flex flex-col items-center gap-4 w-[90%] lg:w-1/2">
                    <span className="font-museo-sans font-semibold text-5xl lg:text-6xl 2xl:text-7xl text-center leading-tight">About our Chapter</span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl text-center leading-8 tracking-widest">
                        Issaquah FCCLA is a nationally recognized chapter that has been making a positive impact in the Issaquah community for over 10 years. Learn more about our chapter below!
                    </span>
                </div>
                <img
                    src="/assets/imgs/chapter/volunteering2.webp"
                    className="rounded-3xl w-[90%] 2xl:w-[65%] 3xl:w-[55%] xl:w-[60%] h-auto object-[50%_30%] object-cover md:aspect-1000/350"
                    alt="IHS Chapter Volunteering"
                />
            </div>

            <div className="flex flex-col justify-center items-center gap-16 mx-auto w-[90%] max-w-[1000px]">
                <div
                    className="flex flex-col gap-6"
                    id="who"
                >
                    <span className="font-museo-sans font-semibold text-5xl 2xl:text-7xl leading-tight">Who we are</span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                        We are Issaquah FCCLA, a long-standing, nationally recognized FCCLA chapter. Our chapter reflects the core FCCLA values by fostering hands-on skills such as communication, teamwork, and
                        critical thinking. Our members actively engage in service projects that help improve our local community, while also building on their own skills. With lots of awards, and a history of
                        harboring leaders, our chapter stands out as a leader in promoting
                        {" "}
                        <Link
                            to="/fccla#fcs"
                            className="text-fcclared-100 hover:text-fcclared-200 underline transition-colors"
                        >
                            FCS education
                        </Link>
                        {" "}
                        and FCCLA's mission.
                    </span>
                </div>
                <div
                    className="flex flex-col gap-6"
                    id="what"
                >
                    <span className="font-museo-sans font-semibold text-5xl 2xl:text-7xl leading-tight">What we do</span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                        Our chapter has many activities, all of our
                        {" "}
                        <Link
                            to="/calendar"
                            className="text-fcclared-100 hover:text-fcclared-200 underline transition-colors"
                        >
                            daily meetings and events
                        </Link>
                        {" "}
                        are planned by our dedicated officers according to our
                        {" "}
                        <Link
                            to="/about#pow"
                            className="text-fcclared-100 hover:text-fcclared-200 underline transition-colors"
                        >
                            Program of Work
                        </Link>
                        . We host a lot of different events, including fundraisers, community service projects, and skill-building workshops that benefit both our members and in turn the Issaquah community. All
                        of these events help our members gain valuable skills such as leadership, decision-making, and creativity. Not only that, we help our members create passion projects to make a real impact
                        on the community, as well as compete at regionals, state, and national FCCLA competitions.
                    </span>
                </div>
                <div
                    className="flex flex-col gap-6"
                    id="pow"
                >
                    <span className="font-museo-sans font-semibold text-5xl 2xl:text-7xl leading-tight">Our program of work (POW)</span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                        Our chapter’s
                        {" "}
                        <a
                            href="/POW.pdf"
                            className="text-fcclared-100 hover:text-fcclared-200 underline transition-colors"
                            target="_blank"
                        >
                            Program of Work
                        </a>
                        {" "}
                        is designed to provide a well-rounded experience for all members, focusing on personal growth, leadership development, and community impact. Every activity we host or participate in
                        reflects the following core components:
                    </span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                        <ul className="my-4 ml-8 list-disc">
                            <li>Organization and Management</li>
                            <li>Planning and Evaluation</li>
                            <li>Community Service</li>
                            <li>Leadership Development and Demonstration</li>
                            <li>Finance and Fundraising</li>
                            <li>Competitive Events</li>
                            <li>Employability and Career Skills</li>
                            <li>Student Recognition</li>
                            <li>Recreational and Social Activities</li>
                            <li>Public Relations and Advocacy</li>
                        </ul>
                    </span>
                    <span className="ml-3 font-museo-sans font-semibold text-3xl leading-tight">National and State Events</span>
                    <span className="block ml-3 font-montserrat font-light text-xl leading-8 tracking-widest">
                        As a chapter, we actively participate in FCCLA conferences to connect with members from across the state and nation:
                    </span>
                    <span className="block ml-3 font-montserrat font-light text-xl leading-8 tracking-widest">
                        <ul className="my-4 ml-8 list-disc">
                            <li>Region 4 Fall Conference</li>
                            <li>Region 4 Regionals Conference</li>
                            <li>Washington State Leadership Conference</li>
                            <li>National Leadership Conference</li>
                        </ul>
                    </span>
                    <span className="ml-3 font-museo-sans font-semibold text-3xl leading-tight">Locally Planned Events</span>
                    <span className="block ml-3 font-montserrat font-light text-xl leading-8 tracking-widest">
                        In addition to state and national programs, our chapter organizes a variety of local activities to keep members engaged and involved in our community:
                    </span>
                    <span className="block ml-3 font-montserrat font-light text-xl leading-8 tracking-widest">
                        <ul className="mt-4 ml-8 list-disc">
                            <li>Weekly Chapter Meetings</li>
                            <li>Chapter Officer Meetings</li>
                            <li>Club Fairs</li>
                            <li>Fundraising Events</li>
                            <li>FCCLA Week</li>
                        </ul>
                    </span>
                </div>
                <div
                    className="flex flex-col gap-6"
                    id="why"
                >
                    <span className="font-museo-sans font-semibold text-5xl 2xl:text-7xl leading-tight">Why Join</span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                        As a member, you will gain leadership experience, build career-ready skills, participate in service projects, earn recognition at competitions, and have the opportunity to make a real
                        impact in our community.
                        <br />
                        <br />
                        We keep our members engaged through lots of volunteering opportunities, fun events, interactive activities, and regular social media posts.
                        <br />
                        <br />
                        For updates and more insights into what we do, follow us on
                        {" "}
                        <a
                            href="https://www.instagram.com/issaquahfccla"
                            target="_blank"
                            rel="noreferrer noopener"
                            className="text-fcclared-100 hover:text-fcclared-200 underline transition-colors"
                        >
                            Instagram
                        </a>
                    </span>
                </div>
                <div
                    className="flex flex-col gap-6"
                    id="join"
                >
                    <span className="font-museo-sans font-semibold text-5xl 2xl:text-7xl leading-tight">How to join</span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                        Joining our chapter is very straight forward! To become an official member, there is a club fee of
                        {" "}
                        <u>$20</u>
                        , plus you need an ASB membership, which is
                        <u>$65</u>
                        .
                        <br />
                        <br />
                        While the official deadline to join and qualify for national recognition programs and competitions is
                        {" "}
                        <u>November 1st</u>
                        , you're welcome to join anytime throughout the year.
                        <br />
                        <br />
                        To sign up, come to one of our Monday meetings (
                        <u>snacks provided!</u>
                        ) after school and talk to Mrs. Orton, our advisor. Want to learn more about FCCLA? Visit our
                        <u>club fair booth</u>
                        {" "}
                        at the start of the school year, attend our
                        {" "}
                        <u>STAR Events workshop</u>
                        , or join us for
                        {" "}
                        <u>FCCLA trivia</u>
                        .
                        <br />
                        <br />
                        Interested but don't know where to start? Fill out our
                        {" "}
                        <a
                            href="https://forms.gle/afuRc9dYyMCc2GJd8"
                            target="_blank"
                            rel="noreferrer noopener"
                            className="text-fcclared-100 hover:text-fcclared-200 underline transition-colors"
                        >
                            Interest Form
                        </a>
                        {" "}
                        and we'll reach out to help you get involved.
                    </span>
                </div>
            </div>
        </>
    )
}

export default About
