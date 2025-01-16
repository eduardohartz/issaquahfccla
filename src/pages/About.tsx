import { Helmet, HelmetProvider } from "react-helmet-async"

function About() {
    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>About Us | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
            <div className="mt-40 flex h-screen w-screen flex-col items-center gap-14">
                <div className="flex w-[90%] flex-col items-center gap-4 lg:w-1/2">
                    <span className="text-center font-museoSans text-6xl font-semibold leading-tight">
                        About our Chapter
                    </span>
                    <span className="block text-center font-montserrat text-xl font-light leading-8 tracking-widest">
                        Issaquah FCCLA is a nationally recognized chapter that has been making a positive impact in the Issaquah community for over 10 years. Learn more about our chapter below!
                    </span>
                </div>
                <img src="/imgs/ourchapter/volunteering.jpg" className="h-[350px] w-[90%] max-w-[1000px] rounded-3xl object-cover object-[50%_45%]" alt="FCCLA nationals 2024" />
            </div>

            <div className="mx-auto flex w-[90%] max-w-[1000px] flex-col items-center justify-center gap-16">

                <div className="flex flex-col gap-6">
                    <span className="font-museoSans text-5xl font-semibold leading-tight">
                        Who we are
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        FCCLA helps students connect classroom learning with real-world applications. FCCLA focuses on core skills like child development, sustainable living, career planning, and more! This is done through hands on projects and competitions. Not only that, FCCLA fosters leadership, teamwork, and community engagement by encouraging students to take active roles in their schools and communities.
                    </span>
                </div>
                <div className="flex flex-col gap-6">
                    <span className="font-museoSans text-5xl font-semibold leading-tight">
                        What we do
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        FCCLA is deeply rooted in Family and Consumer Sciences (FCS), which is a field dedicated to helping individuals develop practical skills that center on family, work, and community. FCS focuses on daily life skills, such as promoting well-being, building meaningful relationships, and managing resources. FCS helps people foster healthier life styles, and contribute to stronger families and communities.
                    </span>
                </div>
                <div className="flex flex-col gap-6">
                    <span className="font-museoSans text-5xl font-semibold leading-tight">
                        Why you will like us
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        FCCLA is deeply rooted in Family and Consumer Sciences (FCS), which is a field dedicated to helping individuals develop practical skills that center on family, work, and community. FCS focuses on daily life skills, such as promoting well-being, building meaningful relationships, and managing resources. FCS helps people foster healthier life styles, and contribute to stronger families and communities.
                    </span>
                </div>
                <div className="flex flex-col gap-6">
                    <span className="font-museoSans text-5xl font-semibold leading-tight">
                        Our program of work (POW)
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        FCCLA is deeply rooted in Family and Consumer Sciences (FCS), which is a field dedicated to helping individuals develop practical skills that center on family, work, and community. FCS focuses on daily life skills, such as promoting well-being, building meaningful relationships, and managing resources. FCS helps people foster healthier life styles, and contribute to stronger families and communities.
                    </span>
                </div>
                <div className="flex flex-col gap-6">
                    <span className="font-museoSans text-5xl font-semibold leading-tight">
                        How to join
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        FCCLA is deeply rooted in Family and Consumer Sciences (FCS), which is a field dedicated to helping individuals develop practical skills that center on family, work, and community. FCS focuses on daily life skills, such as promoting well-being, building meaningful relationships, and managing resources. FCS helps people foster healthier life styles, and contribute to stronger families and communities.
                    </span>
                </div>
            </div>
        </>
    )
}

export default About
