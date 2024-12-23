import { HelmetProvider, Helmet } from "react-helmet-async"

function Landing() {
    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>Home | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
            <div>
                <img src="/imgs/nationals2024.png" className="h-screen w-screen object-cover" />
            </div>
        </>
    )
}

export default Landing
