
import './App.css'
import Counter from './Counter';
import Team from './Team';
import Users from './Users';
import Friends from './Friends';

function App() {
 function handleClick(){
  alert('button clicked');
 }
 function handleClick2(){
  alert('button clicked2');
 }
 const addToFive=(num)=>{
  alert(num+5);
 }

  return (
    <>
     
          <h1>React 2</h1>
          <Friends></Friends>
          <Users></Users>
          <Team></Team>
          <Counter></Counter>
          
          
          <div>
          <button onClick={handleClick}>click me</button>
          <button onClick={handleClick2}>click me2</button>
          <button onClick={() => alert('third clicked')}>third</button>
          <button onClick={() => addToFive(3)}>four</button>
         </div>

    </>
  )
}

export default App
