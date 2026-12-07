import React from "react";
import NavButton from "../nav_props/NavButton";

interface NavItems {
    name: string;
    path: string;
}

export default function HomeScreen() {
    const items: NavItems[] = [
        { name: "Games List", path: "/gameslist" },
        { name: "Dice Menu", path: "/dicemenu" },
        { name: "Help", path: "/help" },
        { name: "About", path: "/about" },
    ];
    let navButtons: any[] = [];
    let keyId = 1;
    items.forEach(n => {
        navButtons.push(<NavButton key={keyId} name={n.name} path={n.path} />);
        keyId += 1;
    })
    return (
        <>
            <AppHeader />
            <ul>{navButtons}</ul>
        </>
    );
}

function AppHeader() {
    return(
        <div>
            <h1>Welcome to Pentadrone!</h1>
            <h2>Your Table, Your Tools</h2>
        </div>
    );
}