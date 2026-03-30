import './App.css'
import Lottery from './Lottery'; 
//import LudoBoard from './LudoBoard.jsx'    <LudoBoard /> </Lottery>
//import TodoList from './TodoList'    <TodoList /> <TicketNum/>
import TicketNum from './TicketNum';
//import Ticket from './Ticket';
import {sum} from "./helper";


function App() {

  let winCondition =(ticket)=>{
    return sum(ticket)===15;
  }

  return (
    <>
      <Lottery n={3} winCondition={winCondition}/> 
      
    </>
  )
}

export default App;
