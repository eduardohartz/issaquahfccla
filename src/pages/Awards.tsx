import { Helmet, HelmetProvider } from "react-helmet-async"

function Awards() {
    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>Chapter Awards | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
        </>
    )
}

export default Awards
