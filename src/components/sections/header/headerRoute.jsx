import { Link } from "react-router-dom";
import Button from "../../../generics/button";
import "../../../styles/header.css"

const Header = () => {
    return (
        <div className="header">

            <div className="webLogo">
                <Link to={'/'}>ReserveRadar</Link>
            </div>

            <div>
                <Link to={'/contact'}>
                    <Button text="Contact us" className="header-buttons"/>
                </Link>
                <Link to={'/login'}>
                    <Button text="Login" className="header-buttons"/>
                </Link>
                <Link to={'/signup'}>
                    <Button text="Sign up" className="header-buttons"/>
                </Link>
            </div>
            
        </div>  
    );
};

export default Header;