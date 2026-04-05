import { useState } from "react"

export default function Counter(){
    const [count, setCount] = useState(0);
    const handleAdd=()=>{
        const newCount=count+1;
        setCount(newCount)
    }
    const hanldeReduce=()=>{
        const newCount=count-1;
        setCount(newCount)
    }
    const counterStyle={
        border:'2px solid blue',
        margin:'10px',
        padding:'10px'
    }

    return(
        <div style={counterStyle}>
            <h3>Counter: {count}</h3>
            <button onClick={handleAdd}>Add</button>
            <button onClick={hanldeReduce}>Reduce</button>
        </div>
    )
}
