import Link from "next/link";
import Image from "next/image";
import MainHeaderBackground from "./main-header-background";
import logo from '../../assets/icons/logo.png'
import classes from "./main-header.module.css";
import NavLink from "./nav-link";


const MainHeader : React.FC<any> = ({}) => {
    return (
        <>
         <MainHeaderBackground />
         <header className={classes.header}>
           <Link href='/'>
            <Image src={logo} alt='logo' priority width={150} height={150} />
           </Link>
           <nav>
            <ul>
                <li>
                    <NavLink href='/meals'>Browse Meals</NavLink>
                </li>
            </ul>
             <ul>
                <li>
                    <NavLink href='/community'>Foodies Community</NavLink>
                </li>
            </ul>
           </nav>
         </header>
        </>
    );
}

export default MainHeader;