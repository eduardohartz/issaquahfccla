import { Helmet, HelmetProvider } from "react-helmet-async"
import ImageGallery from "react-image-gallery"

const images = [
    {
        original: "/imgs/landing/slide_1.jpg",
    },
    {
        original: "/imgs/landing/slide_2.jpg",
    },
    {
        original: "/imgs/landing/slide_3.jpg",
    },
    {
        original: "/imgs/landing/slide_4.jpg",
    },
]

function Landing() {

    return (
        <>
            <HelmetProvider>
                <Helmet>
                    <title>Home | Issaquah FCCLA</title>
                </Helmet>
            </HelmetProvider>
            <div className="mt-10 flex h-screen w-screen items-center justify-between">
                <div className="h-[500px] w-1/2 pl-20">
                    <span className="font-museoSans text-6xl font-semibold leading-tight">
                        Issaquah High School FCCLA Chapter Website
                    </span>
                    <span className="ml-4 mr-20 mt-6 block font-montserrat text-xl font-light leading-8 tracking-widest">
                        Lorem ipsum dolor sit amet consectetur. Sit ullamcorper in quis nunc est. Consectetur in pellentesque eu lorem aliquam nisl
                    </span>
                </div>
                <div className="w-1/2 pl-20">
                    <div className="max-h-[550px] max-w-[550px] overflow-clip rounded-[62px]">
                        <ImageGallery
                            items={images}
                            showThumbnails={false}
                            showFullscreenButton={false}
                            showPlayButton={false}
                            showBullets={true}
                            autoPlay={true}
                            useTranslate3D={false}
                            showNav={false}
                            useBrowserFullscreen={false}
                            disableThumbnailScroll={true}
                            showIndex={false}
                            renderCustomControls={() => null}

                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Landing
