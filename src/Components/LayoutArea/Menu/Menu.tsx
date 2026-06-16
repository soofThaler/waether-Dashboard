import { NavLink } from "react-router-dom";
import "./Menu.css";

export function Menu()  {
    return (
        <div className="Menu">
            <NavLink to="/home">Home</NavLink>
            <NavLink to="/history">History</NavLink>
            <NavLink to="/about">About</NavLink>
        </div>
    );
}
