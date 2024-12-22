import { Helmet, HelmetProvider } from "react-helmet-async"

function Officers() {
    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>Chapter Officers | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
        </>
    )
}

export default Officers
