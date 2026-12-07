import React from "react";
import { NavLink } from "react-router-dom";

type NavButtonProps = {
    name: string;
    path: string;
}
export default function NavButton({name, path}: NavButtonProps) {
    return(
        <NavLink to={path}>
            <button>{name}</button>
        </NavLink>
    );
}