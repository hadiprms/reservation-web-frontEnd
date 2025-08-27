import { Link } from "react-router-dom";
import Contact from "./headerParts/contact";


const Header = () => {

    return (
        <div>
            <Link to={'/'}>
            ReserveRadar</Link>
            <Link to={'/contact'}>
                <button>contact</button>
            </Link>
            <Link to={'/login'}>
                <button>Login</button>
            </Link>
            <Link to={'/signup'}>
                <button>Sign up</button>
            </Link>
        </div>  
    );
};

export default Header;