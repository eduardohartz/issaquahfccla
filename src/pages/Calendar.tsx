function Calendar() {
    return (
        <>
            <title>Calendar | Issaquah FCCLA</title>
            <div className="flex flex-col items-center gap-14 mt-40 xl:mb-72 w-screen h-screen xl:h-fit">
                <div className="flex flex-col items-center gap-4 w-[90%] lg:w-1/2">
                    <span className="font-museo-sans font-semibold text-5xl text-center lg:text-6xl 2xl:text-7xl leading-tight">
                        Calendar
                    </span>
                    <span className="block font-light font-montserrat text-center text-xl 2xl:text-2xl leading-8 tracking-widest">
                        Stay up-to-date with our chapter events, meetings, and important dates. Check out our calendar below for more information on upcoming events and activities.
                    </span>
                </div>
                <div className="rounded-3xl w-[90%] xl:w-[60%] 2xl:w-[65%] 3xl:w-[55%]">
                    <iframe src="https://calendar.google.com/calendar/embed?src=l9295di59jgvf82ufu5gunv4ts%40group.calendar.google.com&ctz=America%2FLos_Angeles" className="outline-hidden rounded-lg w-full h-[400px] sm:h-[500px] md:h-[550px] lg:h-[600px] 2xl:h-[800px]"></iframe>
                </div>
            </div>
        </>
    )
}

export default Calendar
