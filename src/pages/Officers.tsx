import { Helmet, HelmetProvider } from "react-helmet-async"

function Officers() {
    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>Chapter Officers | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
            <div className="mt-40 flex h-screen w-screen flex-col items-center gap-14">
                <div className="flex w-[90%] flex-col items-center gap-4 lg:w-1/2">
                    <span className="text-center font-museoSans text-6xl font-semibold leading-tight">
                        Chapter Officers
                    </span>
                    <span className="block text-center font-montserrat text-xl font-light leading-8 tracking-widest">
                        Our chapter officerrs are the cornerstone of our chapter. They lead our chapter in all of our activities and events. Learn more about them below.
                    </span>
                </div>
                <img src="/imgs/fccla/students.jpg" className="h-[350px] w-[90%] max-w-[1000px] rounded-3xl object-cover object-[50%_30%]" alt="FCCLA nationals 2024" />
            </div>
        </>
    )
}

export default Officers
