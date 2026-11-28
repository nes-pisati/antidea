import React, { useState } from "react";
import Styles from "./video-button.module.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCirclePlay } from '@fortawesome/free-regular-svg-icons'
import { Dialog } from 'primereact/dialog';

export default function VideoButton() {

    const [visible, setVisible] = useState(false)

    return (
        <>
            <button className={Styles.container} onClick={() => setVisible(true)}>
                <div className={Styles.elements}>
                    <FontAwesomeIcon icon={faCirclePlay} className={Styles.icon} />
                    Guarda il documentario
                </div>
            </button>

            <Dialog
                visible={visible}
                className={Styles.dialog}
                headerStyle={{ backgroundColor: "var(--color-bg)", color: "white" }}
                contentStyle={{ backgroundColor: "var(--color-bg)", color: "white" }}
                onHide={() => { if (!visible) return; setVisible(false); }}
                closable={true}>
                <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/watch?v=Jo07YIB3HBU"
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                >
                </iframe>
            </Dialog>
        </>
    )
}