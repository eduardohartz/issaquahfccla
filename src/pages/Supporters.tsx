
function Supporters() {
    return (
        <>
            <title>Chapter Supporters | Issaquah FCCLA</title>
            <div className="flex flex-col items-center gap-14 mt-40 w-screen h-screen">
                <div className="flex flex-col items-center gap-4 w-[90%] lg:w-1/2">
                    <span className="font-museoSans font-semibold text-6xl text-center leading-tight">
                        Chapter Supporters
                    </span>
                    <span className="block font-light font-montserrat text-center text-xl leading-8 tracking-widest">
                        We would like to thank our supporters for their generous donations and support of our chapter. We couldn't do it without you!
                    </span>
                </div>
                <img src="/imgs/fccla/students.jpg" className="rounded-3xl w-[90%] max-w-[1000px] h-[350px] object-[50%_30%] object-cover" alt="FCCLA nationals 2024" />
            </div>
        </>
    )
}

export default Supporters
