import { Helmet, HelmetProvider } from "react-helmet-async"

function Awards() {
    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>Chapter Awards | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
            <div className="mt-40 flex h-screen w-screen flex-col items-center gap-14">
                <div className="flex w-[90%] flex-col items-center gap-4 lg:w-1/2">
                    <span className="text-center font-museoSans text-6xl font-semibold leading-tight">
                        Chapter Awards
                    </span>
                    <span className="block text-center font-montserrat text-xl font-light leading-8 tracking-widest">
                        Our chapter has won numerous awards at the state and national level. We are proud of our members and their hard work. Learn more about our awards below.
                    </span>
                </div>
                <img src="/imgs/fccla/students.jpg" className="h-[350px] w-[90%] max-w-[1000px] rounded-3xl object-cover object-[50%_30%]" alt="FCCLA nationals 2024" />
            </div>
        </>
    )
}

export default Awards
