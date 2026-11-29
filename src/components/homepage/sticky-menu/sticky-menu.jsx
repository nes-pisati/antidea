import React, { useEffect, useRef, useState } from "react";
import useMenuItems from "../../../hooks/use-menu-items";
import Styles from "./sticky-menu.module.css";

const SCROLL_THRESHOLD = 40;

export default function StickyMenu() {
    const items = useMenuItems();
    const [isVisible, setIsVisible] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const rootRef = useRef(null);

    useEffect(() => {
        let ticking = false;

        const update = () => {
            const visible = window.scrollY > SCROLL_THRESHOLD;
            setIsVisible(visible);
            if (!visible) setIsOpen(false);
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(update);
            }
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const onPointerDown = (e) => {
            if (!rootRef.current?.contains(e.target)) setIsOpen(false);
        };
        document.addEventListener("pointerdown", onPointerDown);
        return () => document.removeEventListener("pointerdown", onPointerDown);
    }, [isOpen]);

    const handleSelect = (item) => {
        setIsOpen(false);
        item.onSelect();
    };

    return (
        <nav
            ref={rootRef}
            className={[
                Styles.root,
                isVisible && Styles.visible,
                isOpen && Styles.open,
            ].filter(Boolean).join(" ")}
            aria-hidden={!isVisible}
            inert={!isVisible}
            onMouseLeave={() => setIsOpen(false)}
        >
            <button
                type="button"
                className={Styles.burger}
                aria-label="Menu"
                aria-expanded={isOpen}
                onClick={() => setIsOpen(o => !o)}
            >
                <span />
                <span />
                <span />
            </button>
            <ul className={Styles.panel}>
                {items.map(item => (
                    <li key={item.key}>
                        <button
                            type="button"
                            className={`${Styles.item} ${item.active ? Styles.active : ""}`}
                            onClick={() => handleSelect(item)}
                        >
                            {item.label}
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
