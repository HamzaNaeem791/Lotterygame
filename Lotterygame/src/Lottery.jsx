import "./Lottery.css"
import { useState } from "react"
export default function Lottery (){
        let[ticket,setTicket] = useState(genTicket(3));
        let isWinnning = sum(ticket) === 15;
        console.log(isWinnning);
         function genTicket(n){
            let arr = new Array(n);
            for(let i=0;i<n;i++){
                   arr[i] = Math.floor(Math.random()*10);
            }
            return arr;
         }
         function sum(arr){
            return arr.reduce((sum,curr)=>sum+curr,0);
         }
         let buyTicket=()=>{
            setTicket(genTicket(3));
         }
    return(
        <>     
        <div className="Box">
         <h2>Lottery Game</h2>
              <div className="ticket" >
                <span>{ticket[0]}</span>
                <span>{ticket[1]}</span>
                <span>{ticket[2]}</span>
              </div>
              <br /><br />
              <button onClick={buyTicket}>New Ticket</button>
              <h2>{isWinnning ? "Congrats ! You won " : "Try Again"}</h2>
              </div>
        </>
    )
}