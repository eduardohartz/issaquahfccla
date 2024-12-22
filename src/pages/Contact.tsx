import { Helmet, HelmetProvider } from "react-helmet-async"

function Contact() {
    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>Contact Us | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
        </>
    )
}

export default Contact
