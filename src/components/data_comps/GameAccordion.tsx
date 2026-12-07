import React, { FormEvent, useState } from "react";
import DataTable, { TableColumn } from "react-data-table-component";
import { useNavigate } from "react-router-dom";
import { saveGameHandler, deleteGameHandler } from "../../bridge-functions";

interface GameAccordianProps {
    id: string,
    name: string,
    playerList: string,
    characterList: string,
    path: string,
    formId: number,
    onDelete: (id: string) => void;
}

interface GameDisplay {
    id: number,
    playerList: string,
    characterList: string,
}

export function GameAccordion({id, name, playerList, characterList, path, formId, onDelete}: GameAccordianProps) {
    const [status, setStatus] = useState<string>("Status: ");
    const [show, setShow] = useState<boolean>(false);
    const[n, setN] = useState<string>(name);
    const [data, setData] = useState<GameDisplay[]>([
        { id: 1, playerList: playerList, characterList: characterList },
    ]);

    const handleCellEdit = (row: GameDisplay, value: string, column: TableColumn<GameDisplay>) => {
        console.log(column.id, value);
        const field = column.id as 'players' | 'characters';
        setData(prev =>
            prev.map(c => (c.id === row.id ? { ...c, [field]: value } : c)),
        );
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const row = data[0];
        let p = ""
        if (path === undefined) {
            console.log('Generating empty path.');
        } else {
            p = path;
        }
        const result = await saveGameHandler({
            path: p,
            name: n,
            playerList: row.playerList,
            characterList: row.characterList,
        })

        setStatus(result.ok ? "Status: Saved" : `Status: Save failed: ${result.error}`)
    }

    const handleDelete = () => {
        if (!window.confirm(`Delete ${n}? THIS ACTION CANNOT BE UNDONE.`)) return;

        let p = "";
        if (path === undefined) console.log('Using an empty temp path.');

        const result = deleteGameHandler({
            path: p,
            name: n,
        });
        onDelete(id);
        // If successful we actually don't see anything lol oops.
        setStatus(result.ok ? "Status: Deleted" : `Status: Error deleting: ${result.error}`);
    }

    const cols: TableColumn<GameDisplay>[] = [
        { id: 'playerList', name: 'Players', selector: row => row.playerList, editable: true, onCellEdit: handleCellEdit },
        { id: 'characterList', name: 'Characters', selector: row => row.characterList, editable: true, onCellEdit: handleCellEdit },
    ];

    const navigate = useNavigate();

    return(
        <div>
            <h2>{n}</h2>
            <button onClick={() => {
                show ? setShow(false) : setShow(true)
            }}>
                Toggle {name}
            </button>
            {show ? (
                <div>
                    <form id={String(formId)} onSubmit={handleSubmit}>
                        <label>Name</label><br />
                        <input onChange={e => setN(e.target.value)} type="text" value={n} /><br />
                    </form>
                    <DataTable columns={cols} data={data}/>
                    <button onClick={() => navigate("/initiative", { state: {characterString: data[0].characterList } })}>Load Initiative</button><br />
                    <button form={String(formId)} type="submit">Save</button>
                    <button onClick={handleDelete}>Delete</button>
                    <p>{status}</p>
                </div>
            ) : (
                <p></p>
            )}
        </div>
    );
}
