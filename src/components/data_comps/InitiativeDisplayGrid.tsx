import React, { useState } from "react"
import DataTable, { ContextMenuAction, TableColumn } from 'react-data-table-component'
import Popup from 'reactjs-popup';
import 'reactjs-popup/dist/index.css';
import DiceForm from "./DiceForm";
import CharacterForm from "./CharacterForm";
import { DiceLogic } from "../../logic_handling/dice_logic";

interface Character {
    id: number,
    name: string,
    currentRoll: string,
    bonus: string,
}

interface InitiativeGridProps {
    characterString: string,
}

const diceLogic = new DiceLogic();

export default function InitiativeGrid({characterString}: InitiativeGridProps) {

    // TODO Make this not bad
    let id = 1;
    const charArray: string[] = characterString.split(",");
    let initialData: Character[] = [];
    charArray.forEach(s => {
        initialData.push( { id: id, name: s, currentRoll: "0", bonus: "0" } );
        id += 1;
    })

    const [data, setData] = useState<Character[]>(initialData);

    const handleCellEdit = (row: Character, value: string, column: TableColumn<Character>) => {
        const field = column.id as 'name' | 'currentRoll' | 'bonus';
            setData(prev =>
                prev.map(c => (c.id === row.id ? { ...c, [field]: value } : c)),
            );
    };

    const cols: TableColumn<Character>[] = [
        { id: "name", name: "Character", selector: row => row.name },
        { id: "currentRoll", name: "Roll", selector: row => row.currentRoll, sortable: true, editable: true, onCellEdit: handleCellEdit },
        { id: "bonus", name: "Bonus", selector:row => row.bonus, sortable: true, editable: true, onCellEdit: handleCellEdit },
    ];

    const rowActions = (): ContextMenuAction[] => [
        { id: 'rollMain', label: 'Roll' },
        { id: 'rollAdv', label: 'Roll Advantage' },
        { id: 'rollDis', label: 'Roll Disadvantage' },
        { id: 'delete', label: 'Delete'},
    ]

    const [rowId, setRowId] = useState<number | null>(null);
    const selectedChar = data.find(c => c.id === rowId);
    const charBonus = selectedChar?.bonus ?? "0";

    const [addNewCharacter, setAddNewCharacter] = useState<boolean>(false);

    const closeRollPopup = () => setRowId(null);
    const closeCharacterPopup = () => setAddNewCharacter(false)

    const rollDice = (roll: string) => {
        console.log(roll);
        if (rowId === null) return;
        setData(prev => 
            prev.map(r => (r.id === rowId ? { ...r, currentRoll: roll, }: r)),
        );
    };
    const addCharacter = (name: string, bonus: string) => {
        console.log("Adding " + name + " with a bonus of " + bonus);
        if (!addNewCharacter) false;

        setData(prev => [
            ...prev,
            { id: id, name: name, currentRoll: "0", bonus: bonus}
        ]);
        id += 1;
    }

    return(
        <>
        <DataTable 
        columns={cols}
        data={data} 
        contextMenu={{trigger: 'both', menuPosition: 'end'}}
        contextMenuActions={{row: rowActions}}
        onContextMenuAction={(action, ctx) => {
            if (ctx.type !== 'row') return;
            if (action.id === 'rollAdv') setData(prev => prev.map(r => (r.id === ctx.row.id ? { ...r, currentRoll: diceLogic.rollAdv(Number(r.bonus))} : r)));
            if (action.id === 'rollDis') setData(prev => prev.map(r => (r.id === ctx.row.id ? { ...r, currentRoll: diceLogic.rollDis(Number(r.bonus))} : r)));
            if (action.id === 'rollMain') setRowId(ctx.row.id);
            // TODO PUSH TO A STACK FOR UNDO
            if (action.id === 'delete') setData(prev => prev.filter(r => (r.id !== ctx.row.id)));
        }}
        />
        <button onClick={() => setAddNewCharacter(true)}>Add New Character</button>
        <Popup open={rowId !== null} onClose={closeRollPopup} modal>
            <div className="modal">
                <DiceForm onSubmit={rollDice} onDone={closeRollPopup} bonus={charBonus} defaultDice="20" />
            </div>
        </Popup>
        <Popup open={addNewCharacter} onClose={closeCharacterPopup} modal>
            <div className="modal">
                <CharacterForm onSubmit={addCharacter} onDone={closeCharacterPopup} />
            </div>
        </Popup>
        </>
    );
}