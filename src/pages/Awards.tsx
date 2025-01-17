import { Helmet, HelmetProvider } from "react-helmet-async"

function Awards() {
    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>Chapter Awards | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
            <div className="flex flex-col items-center gap-14 mt-40 w-screen h-screen">
                <div className="flex flex-col items-center gap-4 w-[90%] lg:w-1/2">
                    <span className="font-museoSans font-semibold text-6xl text-center leading-tight">
                        Chapter Awards
                    </span>
                    <span className="block font-light font-montserrat text-center text-xl leading-8 tracking-widest">
                        Our chapter has won numerous awards at the state and national level. We are proud of our members and their hard work. Learn more about our awards below.
                    </span>
                </div>
                <img src="/imgs/ourchapter/medals.jpg" className="rounded-3xl w-[90%] max-w-[1000px] h-[350px] object-[50%_10%] object-cover" alt="FCCLA nationals 2024" />
            </div>
        </>
    )
}

export default Awards
