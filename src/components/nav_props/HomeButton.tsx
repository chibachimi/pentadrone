import React from "react";
import { NavLink } from "react-router-dom";

export default function HomeButton() {
    return(
        <NavLink to={"/"}>
            <button>Return Home</button>
        </NavLink>
    );
}