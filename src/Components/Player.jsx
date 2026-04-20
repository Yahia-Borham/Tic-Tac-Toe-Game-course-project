




import { useState } from "react"


const Player = ({ SavePlayerName, Name, playerSymbol, active }) => {

    const [editValue, setEditValue] = useState(false)
    const [playerName, setPlayerName] = useState(Name)
    const [buttonName, setButtonName] = useState("Edit")

    const Enable_Editing = () => {

        setEditValue((editValue) => !editValue)
        if (!editValue)
            setButtonName("Save")
        else {
            setButtonName("Edit")
            SavePlayerName(playerSymbol, playerName)
        }

    }

    const Edit_Name = (e) => {

        setPlayerName(e.target.value)

    }


    let player = <span className="player-name">{playerName}</span>
    if (editValue)
        player = <input type="text" required value={playerName} onChange={Edit_Name} />

    return (
        <li className={active ? "active" : undefined}>
            <span className="player">
                {player}
                <span className="player-symbol">{playerSymbol}</span>
            </span>
            <button onClick={Enable_Editing}>{buttonName}</button>
        </li>
    )

}

export default Player