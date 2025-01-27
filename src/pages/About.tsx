import { useEffect } from "react"
import { Link, useLocation } from "react-router-dom"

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
        if (location.hash === "#join") {
            const helpsSection = document.getElementById("join")
            if (!helpsSection)
                return
            const elementTop = helpsSection.getBoundingClientRect().top + window.scrollY
            window.scrollTo({ top: elementTop - 120, behavior: "smooth" })
        }
        if (location.hash === "#calendar") {
            const helpsSection = document.getElementById("calendar")
            if (!helpsSection)
                return
            const elementTop = helpsSection.getBoundingClientRect().top + window.scrollY
            window.scrollTo({ top: elementTop - 120, behavior: "smooth" })
        }
    }, [location])

    return (
        <>
            <title>About Us | Issaquah FCCLA</title>
            <div className="mt-40 flex h-screen w-screen flex-col items-center gap-14">
                <div className="flex w-[90%] flex-col items-center gap-4 lg:w-1/2">
                    <span className="text-center font-museo-sans text-6xl font-semibold leading-tight">
                        About our Chapter
                    </span>
                    <span className="block text-center font-montserrat text-xl font-light leading-8 tracking-widest">
                        Issaquah FCCLA is a nationally recognized chapter that has been making a positive impact in the Issaquah community for over 10 years. Learn more about our chapter below!
                    </span>
                </div>
                <img src="/assets/imgs/ourchapter/volunteering2.webp" className="h-[350px] w-[90%] max-w-[1000px] rounded-3xl object-cover object-[50%_45%]" alt="IHS Chapter Volunteering" />
            </div>

            <div className="mx-auto flex w-[90%] max-w-[1000px] flex-col items-center justify-center gap-16">

                <div className="flex flex-col gap-6" id="who">
                    <span className="font-museo-sans text-5xl font-semibold leading-tight">
                        Who we are
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        We are Issaquah FCCLA, a long standing, nationally recognized FCCLA chapter. Our chapter reflects the core FCCLA values by fostering hands on skills such as communication, teamwork, and critical thinking. Our members actively engage in service projects that help improve our local community, while also building on their own skills. With lots of awards, and a history of harboring leaders, our chapter stands out as a leader in promoting <Link to={"/fccla#fcs"} className="text-fcclared-100 underline transition-colors hover:text-fcclared-200">FCS education</Link> and FCCLA's mission.
                    </span>
                </div>
                <div className="flex flex-col gap-6" id="what">
                    <span className="font-museo-sans text-5xl font-semibold leading-tight">
                        What we do
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        Our chapter has many activities, all of our <Link to={"/about#calendar"} className="text-fcclared-100 underline transition-colors hover:text-fcclared-200">daily meetings and events</Link> are planned by our dedicated officers according to our <Link to={"/about#pow"} className="text-fcclared-100 underline transition-colors hover:text-fcclared-200">Program of Work</Link>. We host a lot of different events, including fundraisers, community service projects, and skill-building workshops that benefit both our members and in turn the Issaquah community. All of these events help our members gain valuable skills such as leadership, decision making, and creativity. Not only that, we help our members create passion projects to make a real impact on the community, as well as compete at regionals, state, and national FCCLA competitions.
                    </span>
                </div>
                <div className="flex flex-col gap-6" id="pow">
                    <span className="font-museo-sans text-5xl font-semibold leading-tight">
                        Our program of work (POW)
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        Our chapter’s <Link to={"/pow.pdf"} className="text-fcclared-100 underline transition-colors hover:text-fcclared-200">Program of Work</Link> is designed to provide a well-rounded experience for all members, focusing on personal growth, leadership development, and community impact. Every activity we host or participate in reflects the following core components:
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        <ul className="list-disc ml-8 my-4">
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
                    <span className="font-museo-sans text-3xl font-semibold leading-tight ml-3">
                        National and State Events
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest ml-3">
                        As a chapter, we actively participate in FCCLA conferences to connect with members from across the state and nation:
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest ml-3">
                        <ul className="list-disc ml-8 my-4">
                            <li>Region 4 Fall Conference</li>
                            <li>Region 4 Regionals Conference</li>
                            <li>Washington State Leadership Conference</li>
                            <li>National Leadership Conference</li>
                        </ul>
                    </span>
                    <span className="font-museo-sans text-3xl font-semibold leading-tight ml-3">
                        Locally Planned Events
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest ml-3">
                        In addition to state and national programs, our chapter organizes a variety of local activities to keep members engaged and involved in our community:
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest ml-3">
                        <ul className="list-disc ml-8 mt-4">
                            <li>Weekly Chapter Meetings</li>
                            <li>Chapter Officer Meetings</li>
                            <li>Club Fairs</li>
                            <li>Fundraising Events</li>
                            <li>FCCLA Week</li>
                        </ul>
                    </span>
                </div>
                <div className="flex flex-col gap-6" id="join">
                    <span className="font-museo-sans text-5xl font-semibold leading-tight">
                        How to join
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        Joining our chapter is very straight forward! To become an official member, there is a club fee of <u>$20</u>, plus you need an ASB membership, which is <u>$65</u>. While the official deadline to join and qualify for national recognition programs and competitions is <u>November 1st</u>, you’re welcome to join anytime throughout the year. To sign up, come to one of our Monday meetings (<u>snacks provided!</u>) after school and talk to Mrs. Orton, our advisor. Want to learn more about FCCLA? Visit our <u>club fair booth</u> at the start of the school year, attend our <u>STAR Events workshop</u>, or join us for <u>FCCLA trivia</u>. For updates and more insights into what we do, follow us on <a href="https://www.instagram.com/issaquahfccla" target="_blank" className="text-fcclared-100 underline transition-colors hover:text-fcclared-200">Instagram</a>!
                    </span>
                </div>
                <div className="flex w-full flex-col gap-6" id="calendar">
                    <span className="font-museo-sans text-5xl font-semibold leading-tight">
                        Our activities calendar
                    </span>
                    <iframe src="https://calendar.google.com/calendar/embed?src=l9295di59jgvf82ufu5gunv4ts%40group.calendar.google.com&ctz=America%2FLos_Angeles" height="600" className="w-full outline-hidden rounded-lg"></iframe>
                </div>
            </div >
        </>
    )
}

export default About
