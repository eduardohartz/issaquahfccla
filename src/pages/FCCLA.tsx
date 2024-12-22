import { Helmet, HelmetProvider } from "react-helmet-async"

function FCCLA() {
    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>What is FCCLA | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
        </>
    )
}

export default FCCLA
