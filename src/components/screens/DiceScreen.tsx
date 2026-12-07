import React, { useState } from "react";
import HomeButton from "../nav_props/HomeButton";
import DiceForm from "../data_comps/DiceForm";

export default function DiceScreen() {
    const [result, setResult] = useState<string>("N/A");
    const onDone = () => {};
    const onSubmit = (r: string) => {
        setResult(r);
    }

    return (
        <>
        <HomeButton />
        <h1>Dice Menu</h1>
        <DiceForm onSubmit={onSubmit} onDone={onDone} bonus="0" defaultDice="20" />
        <p id="display">Result: {result}</p>"
        </>
    );
}