"use client"

import { useState } from "react"

export default function exemplo(){

    const VarNormal = "qualquer valor ou texto"

    const [VarState, setVarState] = useState(["abacaxi"])

    function alterar() {
        setVarState(...VarState,"Melao")
    }
    return(

<>
<div className="bg-blue-700 ronded-lg w-200 h-200">
    <h1 className="text-bold">O que é o state?</h1>
    <h2>Abaixo a variavel normal</h2>
<p>{VarNormal}</p>

<h2>Abaixo a variavel com state</h2>
<p>{VarState}</p>
<button className="bg-rose-800" w-50 onClick={alterar} >Alterar</button>

</div>


</>

    )
}