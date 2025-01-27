function Awards() {
    return (
        <>
            <title>Chapter Awards | Issaquah FCCLA</title>
            <div className="mt-40 flex h-screen w-screen flex-col items-center gap-14">
                <div className="flex w-[90%] flex-col items-center gap-4 lg:w-1/2">
                    <span className="text-center font-museo-sans text-6xl font-semibold leading-tight">
                        Chapter Awards
                    </span>
                    <span className="block text-center font-montserrat text-xl font-light leading-8 tracking-widest">
                        Our chapter has proudly participated in FCCLA events and programs since 2012, earning state recognition for our dedication and leadership. Learn more about our awards below.
                    </span>
                </div>
                <img src="/assets/imgs/chapter/medals.webp" className="h-[350px] w-[90%] max-w-[1000px] rounded-3xl object-cover object-[50%_10%]" alt="IHS Chapter Medals" />
            </div>
            <div className="mx-auto flex w-[90%] max-w-[1000px] flex-col items-center justify-center gap-16">

                <div className="flex flex-col gap-6" id="who">
                    <span className="font-museo-sans text-5xl font-semibold leading-tight">
                        Participation
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        Our chapter has participated at our local Fall Regional Conference, State Leadership Conference, and National Leadership Conference every year since 2012.
                    </span>
                </div>
                <div className="flex flex-col gap-6" id="who">
                    <span className="font-museo-sans text-5xl font-semibold leading-tight">
                        Recognition
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        We at Issaquah High FCCLA have earned state recognition for our yearly participation in the following events:
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        <ul className="list-disc ml-8 my-4">
                            <li>Multiple Community service events (chapter, region and state)</li>
                            <li>Fall Regional Conference</li>
                            <li>Competitive events</li>
                            <li>Completion of "STEP 1"</li>
                            <li>Completion of "Power of One"</li>
                            <li>FCCLA week</li>
                        </ul>
                    </span>
                </div>
                <div className="flex flex-col gap-6" id="who">
                    <span className="font-museo-sans text-5xl font-semibold leading-tight">
                        Other Awards
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        Discover more of the awards and recognition we’ve received as a chapter over the last 10+ years
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        <ul className="list-disc ml-8 my-4">
                            <li>State recognition of Chapter of the Month in 2021</li>
                            <li>Had a State Officer for Region 4 in 2023-2024</li>
                            <li>Competed in the National Conference (NLC) in 2016, 2019, 2021, and 2023</li>
                        </ul>
                    </span>
                </div>
            </div>
        </>
    )
}

export default Awards
