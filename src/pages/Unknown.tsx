import { Helmet, HelmetProvider } from "react-helmet-async"

function Unknown() {

    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>Page Not Found | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
        </>
    )
}

export default Unknown
