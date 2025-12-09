function Awards() {
    return (
        <>
            <title>Chapter Awards | Issaquah FCCLA</title>
            <div className="flex flex-col items-center gap-14 mt-40 w-screen h-screen">
                <div className="flex flex-col items-center gap-4 w-[90%] lg:w-1/2">
                    <span className="font-museo-sans font-semibold text-5xl lg:text-6xl 2xl:text-7xl text-center leading-tight">Chapter Awards</span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl text-center leading-8 tracking-widest">
                        Our chapter has proudly participated in FCCLA events and programs since 2012, earning state and national recognition for our dedication and leadership. Learn more about our awards below.
                    </span>
                </div>
                <img
                    src="/assets/imgs/chapter/medals.webp"
                    className="rounded-3xl w-[90%] 2xl:w-[65%] 3xl:w-[55%] xl:w-[60%] h-auto object-[50%_10%] object-cover md:aspect-1000/350"
                    alt="IHS Chapter Medals"
                />
            </div>
            <div className="flex flex-col justify-center items-center gap-16 mx-auto w-[90%] max-w-[1000px]">
                <div
                    className="flex flex-col gap-6"
                    id="who"
                >
                    <span className="font-museo-sans font-semibold text-5xl 2xl:text-7xl leading-tight">Participation</span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                        While our chapter has not yet earned official competition awards, we are proud to have consistently represented Issaquah High School at the Fall Regional Conference, State Leadership
                        Conference, and National Leadership Conference every year since 2012. Our ongoing participation reflects our dedication to growth, leadership, and learning through experience.
                    </span>
                </div>
                <div
                    className="flex flex-col gap-6"
                    id="who"
                >
                    <span className="font-museo-sans font-semibold text-5xl 2xl:text-7xl leading-tight">Recognition</span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                        We at Issaquah High FCCLA have earned state recognition for our yearly participation in the following events:
                    </span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                        <ul className="my-4 ml-8 list-disc">
                            <li>Multiple Community service events (chapter, region, and state)</li>
                            <li>Fall Regional Conference</li>
                            <li>Competitive events</li>
                            <li>Completion of "STEP 1"</li>
                            <li>Completion of "Power of One"</li>
                            <li>FCCLA week</li>
                        </ul>
                    </span>
                </div>
                <div
                    className="flex flex-col gap-6"
                    id="who"
                >
                    <span className="font-museo-sans font-semibold text-5xl 2xl:text-7xl leading-tight">Other Awards</span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                        Discover more of the awards and recognition we've received as a chapter over the last 10+ years
                    </span>
                    <span className="block font-montserrat font-light text-xl 2xl:text-2xl leading-8 tracking-widest">
                        <ul className="my-4 ml-8 list-disc">
                            <li>State recognition of Chapter of the Month in 2021</li>
                            <li>Had a State Officer for Region 4 in 2023-2024</li>
                            <li>Competed in the National Conference (NLC) in 2016, 2019, 2021, 2023, and 2025</li>
                        </ul>
                    </span>
                </div>
            </div>
        </>
    )
}

export default Awards
