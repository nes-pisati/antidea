import React, { useEffect, useRef } from "react";
import Styles from "./hero.module.css"
import image from "../../../assets/foto-home.png"
import logo from "../../../assets/logo.svg"

// Per attivare il video: aggiungi il file in src/assets e importalo qui, ad es.
//   import heroVideo from "../../../assets/hero.mp4"
// poi passalo come default di `videoSrc` (o come prop <Hero videoSrc={...} />).
// Finché `videoSrc` è vuoto, la hero mostra l'immagine statica.
const HERO_VIDEO = null;

export default function Hero({ videoSrc = HERO_VIDEO, poster = image }) {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        // React non imposta sempre l'attributo `muted` nel DOM: senza, i browser
        // (Safari iOS in particolare) bloccano l'autoplay.
        video.muted = true;
        const playPromise = video.play();
        if (playPromise?.catch) {
            // Autoplay bloccato (es. risparmio energetico): resta visibile il poster.
            playPromise.catch(() => {});
        }
    }, [videoSrc]);

    return (
        <>
            <div className={Styles.relative}>
                {videoSrc ? (
                    <video
                        ref={videoRef}
                        className={Styles.img}
                        src={videoSrc}
                        poster={poster}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
                        controls={false}
                        disablePictureInPicture
                        disableRemotePlayback
                        controlsList="nodownload nofullscreen noremoteplayback"
                        aria-hidden="true"
                        tabIndex={-1}
                    />
                ) : (
                    <img src={poster} alt="fotografia di donne indiane" className={Styles.img}/>
                )}
                <div className={Styles.antidea}>
                    <img src={logo} alt="logo antidea" className={Styles.logo}/>
                </div>
            </div>
        </>
    )
}
