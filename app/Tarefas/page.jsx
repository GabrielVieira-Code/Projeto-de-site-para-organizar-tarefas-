"use client"

import {  useState } from "react";

export default function Tarefas() {

    const DatadiaSemana = "Segunda-feira, 07 de novembro";
    const titulo = "Minhas tarefas";

    const total = 5;
    const concluidas = 2;
    const porcentagem = Math.round((concluidas / total) * 100);

    const listaTarefas= ["Fazer liçao", "Tirar o lixo", "Estudar Next"]

    const [listaTarefasState, setlistaTarefasState]= useState([]) 

    const [tarefa,setTarefa] = useState("")

    

    function adicionar (){
        setlistaTarefasState([ ...listaTarefasState, tarefa])
            console.log(listaTarefasState)
    }


    return (


        <div className="bg-slate-200 px-90 ">
               
               <h1 className=""> {DatadiaSemana}</h1> 
                 <h1 className="text-4xl font-bold">
                        {titulo}
                    </h1>

            <div className="w-200 h-170 rounded-xl p-5 bg-white shadow-xl mt-3">

            <div className="flex gap-140">
            <p>{concluidas} de {total} concluidas </p>
            <span>{porcentagem}% </span>
            </div>

                {/* Barra de progresso */}
                <div className="h-2 bg-slate-100 rounded-full  ">
                    <div className="h-2 bg-indigo-500 rounded-full"
                        style={{ width: '${porcentagem}%' }}>
                    </div>
                </div>

            <div className="flex gap-1 justify-center mt-3" >
                <input value={tarefa} onChange={(e)=>setTarefa(e.target.value)} placeholder="Digite a tarefa" className="bg-white border border-black p-3 w-200 h-12 rounded-md"  />
                <button onClick={adicionar} className="bg-blue-700 rounded-md w-50 cursor-pointer text-white" >Adicionar</button>
            </div>
               
   
                <div className="bg-slate-300  flex  justify-center h-10 gap-2 mt-5 p-1 rounded-md ">

                <button className="cursor-pointer hover:bg-white bg-slate-300  hover:text-blue-500 rounded-md w-50 ">Todas</button>
            <button className="cursor-pointer hover:bg-white bg-slate-300  hover:text-blue-500 rounded-md w-50 ">Pendentes</button>
            <button className="cursor-pointer hover:bg-white bg-slate-300  hover:text-blue-500 rounded-md w-50 ">Concluidas</button>
                </div>


                <div>
                    <input type="checkbox" name="" id="" />
                    <button>X</button>
                </div>
              

               <ul>
                {
                listaTarefasState.map((tarefa,index)=>(
        
                <li key={index}>Tarefa: {tarefa}</li>

               ))

                }
               </ul>
              

          </div>

            

        </div>
    )
}
