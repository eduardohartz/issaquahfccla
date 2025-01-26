import { useEffect } from "react"
import { useLocation } from "react-router-dom"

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
    }, [location])

    return (
        <>
            <title>About Us | Issaquah FCCLA</title>
            <div className="flex flex-col items-center gap-14 mt-40 w-screen h-screen">
                <div className="flex flex-col items-center gap-4 w-[90%] lg:w-1/2">
                    <span className="font-museoSans font-semibold text-6xl text-center leading-tight">
                        About our Chapter
                    </span>
                    <span className="block font-light font-montserrat text-center text-xl leading-8 tracking-widest">
                        Issaquah FCCLA is a nationally recognized chapter that has been making a positive impact in the Issaquah community for over 10 years. Learn more about our chapter below!
                    </span>
                </div>
                <img src="/imgs/ourchapter/volunteering2.jpg" className="rounded-3xl w-[90%] max-w-[1000px] h-[350px] object-[50%_45%] object-cover" alt="IHS Chapter Volunteering" />
            </div>

            <div className="flex flex-col justify-center items-center gap-16 mx-auto w-[90%] max-w-[1000px]">

                <div className="flex flex-col gap-6" id="who">
                    <span className="font-museoSans font-semibold text-5xl leading-tight">
                        Who we are
                    </span>
                    <span className="block font-light font-montserrat text-xl leading-8 tracking-widest">
                        We are Issaquah FCCLA, a long standing, nationally recognized FCCLA chapter. Our chapter reflects the core FCCLA values by fostering hands on skills such as communication, teamwork, and critical thinking. Our members actively engage in service projects that help improve our local community, while also building on their own skills. With lots of awards, and a history of harboring leaders, our chapter stands out as a leader in promoting FCS education and FCCLA's mission.
                    </span>
                </div>
                <div className="flex flex-col gap-6" id="what">
                    <span className="font-museoSans font-semibold text-5xl leading-tight">
                        What we do
                    </span>
                    <span className="block font-light font-montserrat text-xl leading-8 tracking-widest">
                        Our chapter has many activities, all of our daily meetings and events are planned by our dedicated officers. We host a lot of different events, including fundraisers, community service projects, and skill-building workshops that benefit both our members and in turn the Issaquah community. All of these events help our members gain valuable skills such as leadership, decision making, and creativity. Not only that, we help our members create passion projects to make a real impact on the community, as well as compete at regionals, state, and national FCCLA competitions.
                    </span>
                </div>
                <div className="flex flex-col gap-6" id="pow">
                    <span className="font-museoSans font-semibold text-5xl leading-tight">
                        Our program of work (POW)
                    </span>
                    <span className="block font-light font-montserrat text-xl leading-8 tracking-widest">
                        TODO Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc posuere accumsan nunc, vitae bibendum risus molestie et. Maecenas iaculis convallis velit, id posuere tortor convallis non. Vivamus vehicula turpis nec elit consectetur blandit. Duis congue eleifend facilisis. Duis volutpat, ipsum at cursus aliquet, erat tortor ullamcorper enim, at efficitur nisl velit sed felis. Vestibulum vitae facilisis lacus. Nunc augue est, aliquet id pretium in, tincidunt ac risus.
                    </span>
                </div>
                <div className="flex flex-col gap-6" id="join">
                    <span className="font-museoSans font-semibold text-5xl leading-tight">
                        How to join
                    </span>
                    <span className="block font-light font-montserrat text-xl leading-8 tracking-widest">
                        Joining our chapter is very straight forward! To become an official member, there is a club fee of $20, plus you need an ASB membership, which is $65. While the official deadline to join and qualify for national recognition programs and competitions is November 1st, you’re welcome to join anytime throughout the year. To sign up, come to one of our Monday meetings (snacks provided!) after school and talk to Mrs. Orton, our advisor. Want to learn more about FCCLA? Visit our club fair booth at the start of the school year, attend our STAR Events workshop, or join us for FCCLA trivia. For updates and more insights into what we do, follow us on Instagram!
                    </span>
                </div>
                <div className="flex flex-col gap-6 w-full" id="join">
                    <span className="font-museoSans font-semibold text-5xl leading-tight">
                        Our activities calendar
                    </span>
                    <iframe src="https://calendar.google.com/calendar/embed?src=l9295di59jgvf82ufu5gunv4ts%40group.calendar.google.com&ctz=America%2FLos_Angeles" height="600" className="w-full outline-none"></iframe>
                </div>
            </div>
        </>
    )
}

export default About
