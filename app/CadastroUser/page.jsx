"use client"
import { useState } from "react"
export default function CadastroUsuarios() {

const [nomeUser,setnomeUser] =  useState("")
const [nomeCompleto,setnomeCompleto] =  useState("")
const [email,setemail] =  useState("")
const [senha,setsenha] =  useState("")
const [telefone,setelefone] =  useState("")
const [tipoUser,setipoUser] =  useState("")

const [lista, setLista]= useState([])

function Adicionar() {
    const novoUsuario = {
        nomeCompleto: nomeCompleto,
        nomeUser: nomeUser,
        email: email,
        senha: senha,
        telefone: telefone,
        tipoUser: tipoUser,
    }
        SetTarefas([...lista,novoUsuario])
    



}




    return (
        <main className="min-h-screen bg-slate-100 py-10 px-4">
            {/* ---------- FORMULÁRIO ---------- */}
            <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8">
                <h1 className="text-2xl font-bold text-slate-800 mb-1">Cadastro de Usuários</h1>
                <p className="text-sm text-slate-500 mb-6">Preencha os dados para cadastrar um novo usuário</p>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Usuário</label>
                        <input type="text" placeholder="ex: maria.silva"
                            className="w-full border border-slate-300 rounded-lg px-3 py-2" />
                    </div>
                    <div>
                        <label  className="block text-sm font-medium text-slate-700 mb-1">Nome</label>
                        <input  value={nomeCompleto} onChange={(e)=>setnomeCompleto(e.target.value)} type="text" placeholder="Nome completo"
                            className="w-full border border-slate-300 rounded-lg px-3 py-2" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
                        <input value={email} onChange={(e)=>setemail(e.target.value)} type="email" placeholder="seuemail@exemplo.com"
                            className="w-full border border-slate-300 rounded-lg px-3 py-2" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Senha</label>
                        <input value={senha} onChange={(e)=>setsenha(e.target.value)} type="password" placeholder="********"
                            className="w-full border border-slate-300 rounded-lg px-3 py-2" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Telefone</label>
                        <input type="tel" placeholder="(11) 99999-9999"
                            className="w-full border border-slate-300 rounded-lg px-3 py-2" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de usuário</label>
                        <select className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white">
                            <option value="">Selecione...</option>
                            <option value="Aluno">Aluno</option>
                            <option value="Professor">Professor</option>
                            <option value="Administrador">Administrador</option>
                        </select>
                    </div>
                </div>
                <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold
py-2 rounded-lg transition cursor-pointer">
                    Cadastrar
                </button>
            </div>
            {/* ---------- LISTA DE USUÁRIOS ---------- */}
            <div className="max-w-2xl mx-auto mt-8">
                <h2 className="text-lg font-bold text-slate-800 mb-3">Usuários cadastrados</h2>
                <ul className="space-y-3">
                    {/* MODELO: card fixo. Use este layout dentro do map e depois apague-o. */}
                    <li className="bg-white rounded-xl shadow p-4 flex justify-between items-start">
                        <div>
                            <p className="font-semibold text-slate-800">Maria Silva</p>
                            <p className="text-sm text-slate-500">@maria.silva</p>
                            <p className="text-sm text-slate-600 mt-1">maria@email.com | (11) 99999-9999</p>
                        </div>
                        <span className="text-xs font-medium bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                            Aluno
                        </span>
                    </li>
                </ul>
                <button className="mt-4 text-sm text-red-500 hover:text-red-700 cursor-pointer">
                    Excluir todos
                </button>
            </div>
        </main>
    )
}