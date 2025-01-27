function Supporters() {
    return (
        <>
            <title>Chapter Supporters | Issaquah FCCLA</title>
            <div className="mt-40 flex h-screen w-screen flex-col items-center gap-14">
                <div className="flex w-[90%] flex-col items-center gap-4 lg:w-1/2">
                    <span className="text-center font-museo-sans text-6xl font-semibold leading-tight">
                        Chapter Supporters
                    </span>
                    <span className="block text-center font-montserrat text-xl font-light leading-8 tracking-widest">
                        We would like to thank our supporters for their generous donations and support of our chapter. We couldn't do it without you! Learn more about our supporters below.
                    </span>
                </div>
                <div className="mt-12 flex items-center gap-16 lg:flex-row flex-col">
                    <a href="https://isd411.org" target="_blank" rel="noreferrer">
                        <img src="/assets/imgs/logos/isd.webp" className="h-24" alt="IHS Chapter Supporters" />
                    </a>
                    <a href="https://issaquahhigh.isd411.org/" target="_blank" rel="noreferrer">
                        <img src="/assets/imgs/logos/ihslogo2.webp" className="h-24" alt="IHS Chapter Supporters" />
                    </a>
                    <a href="https://ihsboosters.org/Home" target="_blank" rel="noreferrer">
                        <img src="/assets/imgs/logos/boosters.webp" className="h-28" alt="IHS Chapter Supporters" />
                    </a>
                </div>
            </div>
        </>
    )
}

export default Supporters
