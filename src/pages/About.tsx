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
        </>
    )
}

export default About
