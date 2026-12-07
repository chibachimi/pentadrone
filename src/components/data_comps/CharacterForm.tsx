import React, { FormEvent, useState } from "react";

interface CharacterFormProps {
    onSubmit: (name: string, bonus: string) => void,
    onDone: () => void,
}

export default function CharacterForm({onSubmit, onDone}: CharacterFormProps) {
    const [name, setName] = useState<string>("");
    const [bonus, setBonus] = useState<string>("");

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        onSubmit(name, bonus);
        onDone();
    }

    return (
        <div className="modal">
            <form onSubmit={handleSubmit}>
                <label>Name</label>
                <input type="text" onChange={e => setName(e.target.value)}/><br />
                <label>Bonus</label>
                <input type="text" onChange={e => setBonus(e.target.value)}/><br />

                <button type="submit">Add Character</button>
                <button type="button" onClick={onDone}>Cancel</button>
            </form>
        </div>
    );
}