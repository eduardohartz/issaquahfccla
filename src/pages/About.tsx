import { Helmet, HelmetProvider } from "react-helmet-async"

function About() {
    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>About Us | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
        </>
    )
}

export default About
