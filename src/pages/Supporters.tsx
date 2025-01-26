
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
                        We would like to thank our supporters for their generous donations and support of our chapter. We couldn't do it without you! Learn more about our supporters below.
                    </span>
                </div>
                <div className="flex items-center gap-16 mt-12">
                    <img src="/imgs/isd.png" className="h-24" alt="IHS Chapter Supporters" />
                    <img src="/imgs/ihslogo3.png" className="h-24" alt="IHS Chapter Supporters" />
                    <img src="/imgs/boosters.jpg" className="h-28" alt="IHS Chapter Supporters" />
                </div>
            </div>
        </>
    )
}

export default Supporters
