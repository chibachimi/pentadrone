import React from "react";
import InitiativeGrid from "../data_comps/InitiativeDisplayGrid";
import { useLocation } from "react-router-dom";
import NavButton from "../nav_props/NavButton";

export default function InitiativeScreen() {
    const state = useLocation().state as { characterString: string } | null;
    
    return (
        <div>
            <NavButton path="/gamesList" name="Return To Games" />
            {state ? (
                <InitiativeGrid characterString={state?.characterString} />
            ) : (
                <p>Error: No Game selected!</p>
            )}
        </div>
    );
}