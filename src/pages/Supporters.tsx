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
                <div className="mt-6 md:mt-12 flex items-center gap-8 md:gap-16 lg:flex-row flex-col">
                    <a href="https://isd411.org" target="_blank" rel="noreferrer">
                        <img src="/assets/imgs/logos/isd.webp" className="h-16 sm:h-24" alt="IHS Chapter Supporters" />
                    </a>
                    <a href="https://issaquahhigh.isd411.org/" target="_blank" rel="noreferrer">
                        <img src="/assets/imgs/logos/ihslogo2.webp" className="h-16 sm:h-24" alt="IHS Chapter Supporters" />
                    </a>
                    <a href="https://ihsboosters.org/Home" target="_blank" rel="noreferrer">
                        <img src="/assets/imgs/logos/boosters.webp" className="h-18 sm:h-28" alt="IHS Chapter Supporters" />
                    </a>
                </div>
            </div>
            <div className="mx-auto flex w-[90%] max-w-[1000px] flex-col items-center justify-center gap-16">
                <div className="flex flex-col gap-6" id="who">
                    <span className="font-museo-sans text-5xl font-semibold leading-tight">
                        Supporters
                    </span>
                    <span className="font-museo-sans text-3xl font-semibold leading-tight">
                        <a href="https://isd411.org" target="_blank" className="text-supporting-electric-blue transition-colors hover:text-charcoal underline">
                            Issaquah School District
                        </a>
                    </span>
                    <span className="ml-2 block font-montserrat text-xl font-light leading-8 tracking-widest">
                        The Issaquah School District supports us in many ways, including providing us grants and venues to help us host our events. Thank you!
                    </span>
                    <span className="font-museo-sans text-3xl font-semibold leading-tight">
                        <a href="https://issaquahhigh.isd411.org" target="_blank" className="text-supporting-electric-blue transition-colors hover:text-charcoal underline">
                            Issaquah High School
                        </a>
                    </span>
                    <span className="ml-2 block font-montserrat text-xl font-light leading-8 tracking-widest">
                        Issaquah High School and ASB help us by providing us with funding and promoting for our club. Thank you!
                    </span>
                    <span className="font-museo-sans text-3xl font-semibold leading-tight">
                        <a href="https://ihsboosters.org" target="_blank" className="text-supporting-electric-blue transition-colors hover:text-charcoal underline">
                            Issaquah Boosters
                        </a>
                    </span>
                    <span className="ml-2 block font-montserrat text-xl font-light leading-8 tracking-widest">
                        Issaquah Boosters provides us with extra funding and support for our club, which helps run our club's operations and events. Thank you!
                    </span>
                </div>
                <div className="flex flex-col gap-6" id="who">
                    <span className="font-museo-sans text-5xl font-semibold leading-tight">
                        Becoming a supporter
                    </span>
                    <span className="block font-montserrat text-xl font-light leading-8 tracking-widest">
                        Thank you so much for considering supporting our chapter! Becoming a supporter is very straight forward. Reach out to our club email at <a href="mailto:contact@issaquahfccla.org" className="text-fcclared-100 underline transition-colors hover:text-fcclared-200">contact@issaquahfccla.org</a> explaining how you want to support our club (this can be anything, from continued funding to volunteering opportunities), and we will get back to you as soon as possible! We appreciate your support.
                    </span>
                </div>
            </div>
        </>
    )
}

export default Supporters
