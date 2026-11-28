import { NavLink } from "react-router-dom";
import '../App.css'
import navigation from "../data/navigation";
import profile from "../data/profile";
import ThemeToggle from "../layout/ThemeToggle";


const Header = () => {
    return (
    <div className= "header">
        <div className="header-title">
            <NavLink to="/" end className="header-element" >
                    {profile.initials}
            </NavLink>
            <NavLink to="/" end className="header-element" >
                    {profile.name}
            </NavLink>
        </div>
        <div className="header-nav-bar">
            {navigation.filter(item => item.showInNav).map(item => (
                <div key={item.path}>
                    <NavLink to={item.path} end className="header-element" >
                        {item.label}
                    </NavLink>
                </div>
            ))}
            <ThemeToggle />
        </div>
    </div>
    )
};

// Return the component
export default Header;
