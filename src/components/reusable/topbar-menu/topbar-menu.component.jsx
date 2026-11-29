import { Link } from "react-router-dom";
import Styles from "./topbar-menu.module.css";
import Logo from "../../../assets/logo.svg";
import useMenuItems from "../../../hooks/use-menu-items";

export default function TopbarMenu() {
    const items = useMenuItems();

    return (
        <div className={Styles.container}>
            <Link to={"/"} className={Styles.logoContainer}>
                <img src={Logo} alt="Logo Antidea" className={Styles.logo} />
            </Link>
            <ul>
                {items.map(item => (
                    <li
                        key={item.key}
                        className={item.active ? Styles.active : undefined}
                        onClick={item.onSelect}
                    >
                        {item.label}
                    </li>
                ))}
            </ul>
        </div>
    );
}
