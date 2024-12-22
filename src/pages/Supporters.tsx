import { Helmet, HelmetProvider } from "react-helmet-async"

function Supporters() {
    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>Chapter Supporters | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
        </>
    )
}

export default Supporters
