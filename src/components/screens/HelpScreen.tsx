import React from "react";
import HomeButton from "../nav_props/HomeButton";

export default function HelpScreen() {
    return(
        <div>
            <HomeButton />
            <h1>Help</h1>
            <InfoGames />
            <InfoInitiative />
            <InfoDice />
        </div>
    );
}

function InfoGames() {
    return (
        <div>
            <h1>Games</h1>
            <p>
            Your games are located under the 'Games List' button.<br />
            If it's blank, you don't have any games. Click the 'Create New Game' button.<br />
            A new empty game will be created. Then, click 'Toggle Empty' to open the game accordion.<br />
            Inside the game accordion, you can change the game's name from the text box.<br />
            Below is a table that will list the game's players and characters. If this is empty, you can 
            simply click on the column and type in your players and characters.<br />
            The best practice right now is to keep them as comma separated values. Example:<br />
            "Player 1, Player 2" | "Character 1, Character 2"<br />
            Below that, you can load an initiative table by clicking 'Load Initiative'.<br />
            Save the game to your computer by clicking 'Save', or delete it (if previously saved)
            by clicking 'Delete'.
            </p> <br />
            <hr />
        </div>
    );
}

function InfoInitiative() {
    return (
        <div>
            <h1>Initiative</h1>
            <p>
            You can load an initiative table by clicking 'Load Initiative' under any game table.<br />
            There are three columns: 'Character', 'Roll', 'Bonus'. These will be generated from your loaded game.<br />
            You can manually change the values of the rolls and bonuses. You can sort these columns by clicking the name.<br />
            By right clicking on a column or clicking the three dots at the end, you can bring up the context menu.<br />
            The context menu has the 'Roll', 'Roll Advantage', 'Roll Disadvantage', and 'Delete' actions.<br />
            All three roll options will automatically draw from the character's bonus. Clicking 'Roll' will bring up
            the dice rolling menu.<br />
            'Delete' will delete the character from the table.<br />
            Clicking 'Add New Character' will add an empty character to the table.<br />
            Neither of these actions will add or remove characters from the game itself.
            </p><br />
            <hr />
        </div>
    );
}

function InfoDice() {
    return (
        <div>
            <h1>Dice Menu</h1>
            <p>
            The Dice Menu has three input fields.<br />
            The first is for how many die you want to roll. The default value for this is 1. <br />
            The second is a drop down menu to choose what sided die.<br />
            The last is any bonus you want to add. This field is automatically drawn from the bonus of whichever character you clicked on.<br />
            </p><br />
            <hr />
        </div>
    );
}