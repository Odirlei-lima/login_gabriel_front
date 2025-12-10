"use client"

import Image from "next/image"
import { useState } from "react"
import { useRouter } from "next/navigation"

import Capa from "@/app/imagens/download.jpg"

export default function Login() {

  const router = useRouter()

  const [email, atualizaEmail] = useState("")
  const [senha, atualizaSenha] = useState("")

  function pegaDados() {
    console.log({
      usuario: email,
      senha: senha
    })
  }

  function clicou() {
    if(email === "" || senha === "") {
      alert("Usuário ou senha inválida!")
    }
    else {
      alert("Login feito com sucesso!")
      pegaDados()

      // 🔥 Redireciona para a Home
      router.push("/home")
    }
  }

  return (
    <div className="flex items-center h-screen"> 
      
      <div className="w-[60vw] h-[50vh] bg-green-700 overflow-clip">
        <Image
          src={Capa}
          alt="Capa"
          className="object-cover translate-y-[-15vh]"
        />
      </div>

      <div className="w-[40vw] h-[50vh] flex items-center justify-center">
        <div className="bg-gray-600 p-6 rounded-xl flex flex-col gap-4">
          <h1 className="text-3xl font-bold">Login</h1> 

          <div>
            <p>Email:</p>
            <input
              type="text"
              onChange={(evento)=> atualizaEmail(evento.target.value)}
              placeholder="@email.com"
              className="bg-gray-200 outline-red-500 px-6 py-2 rounded-md text-red-500"
            />
          </div>

          <div>
            <p>Senha:</p>
            <input
              className="bg-gray-200 outline-red-500 px-6 py-2 rounded-md text-red-500"
              type="password"
              placeholder="Senha****"
              onChange={(evento)=> atualizaSenha(evento.target.value)}
            />
          </div>

          <input
            className="bg-red-500 text-xl rounded-md hover:bg-red-300 hover:text-black duration-300"
            type="button"
            value="Entrar"
            onClick={clicou}
          />
        </div>
      </div>

    </div>
  )
}
