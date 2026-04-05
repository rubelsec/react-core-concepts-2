import { useState } from "react"

export default function Team(){
    const [playerCount, setPlayerCount] = useState(11);
    const handleAdd=()=>{
        const newTeam= playerCount+1;
        setPlayerCount(newTeam);
    }
    const handleRemove=()=>{
        const newTeam=playerCount-1;
        setPlayerCount(newTeam);
    }

    const teamStyle={
        border:'2px solid red',
        margin:'10px',
        padding:'10px',
        borderRadius:'10px'
    }
    return(
        <div style={teamStyle}>
            <h3>Players: {playerCount}</h3>
            <button onClick={handleAdd}>Add</button>
            <button onClick={handleRemove}>Remove</button>
        </div>
    )
}