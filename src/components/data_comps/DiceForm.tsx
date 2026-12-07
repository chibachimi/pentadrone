import React, { FormEvent, useState } from "react";
import { DiceLogic } from "../../logic_handling/dice_logic";

interface DiceFormProps {
    bonus: string,
    onSubmit: (roll: string) => void,
    onDone: () => void,
    defaultDice: string,
}

const dicelogic = new DiceLogic();

export default function DiceForm({bonus, onSubmit, onDone, defaultDice}: DiceFormProps) {
    // These are strings to start, then we process them.
    const [mod, setMod] = useState(bonus);
    const [face, setFace] = useState(defaultDice);
    const [num, setNum] = useState('1');

    const [adv, setAdv] = useState<boolean>(false);
    const [dis, setDis] = useState<boolean>(false);

    // TODO NEEDS OPTIMIZATION AND CHECKS
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const m = Number(mod);
        const f = Number(face);
        const n = Number(num);
        console.log(n, f, m);

        let final;
        if (adv) { final = dicelogic.rollAdv(m) }
        else if (dis) { final = dicelogic.rollDis(m) }
        else { final = dicelogic.rollDice(n, f, m) }

        setAdv(false);
        setDis(false);

        onSubmit(final);
        onDone();
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label>Number</label><br></br>
                <input type="number" min={1} defaultValue={1} onChange={e => setNum(e.target.value)}></input><br></br>

                <label>Dice</label><br></br>
                <select name="faceBox" id="faceBox" defaultValue={defaultDice} onChange={e => setFace(e.target.value)}>
                    <option value={"2"}>2</option>
                    <option value={"4"}>4</option>
                    <option value={"6"}>6</option>
                    <option value={"8"}>8</option>
                    <option value={"10"}>10</option>
                    <option value={"12"}>12</option>
                    <option value={"20"}>20</option>
                    <option value={"100"}>100</option>
                </select><br></br>

                <label>Bonus</label><br></br>
                <input type="number" min={0} defaultValue={mod} onChange={e => setMod(e.target.value)}></input><br></br>

                <button type="submit" onClick={() => setAdv(true)}>Roll Advantage</button>
                <button type="submit" onClick={() => setDis(true)}>Roll Disadvantage</button><br></br>

                <button type="submit">Roll</button>
                <button type="button" onClick={onDone}>Cancel</button>
            </form>
        </div>
    );
}