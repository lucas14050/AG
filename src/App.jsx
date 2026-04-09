import { useState } from 'react'
import './App.css'
import logoSQL from './assets/MicrosoftSQLServer.png'
import { Database, Server, HardDrive } from 'lucide-react';


export default function App() {

  return (
    <>
  <main>
    <section>
  <img src={logoSQL} alt="" />
  <h1>SQL Server - Sistema de Gerenciamento de Banco de Dados</h1>
  <p>
    SQL Server é um sistema de gerenciamento de banco de dados desenvolvido pela Microsoft. 
    Sua principal função é armazenar, organizar e consultar informações utilizando a linguagem SQL.
  </p>

  <p>
    Muito utilizado em empresas, sistemas de vendas, controle de estoque e aplicações web, 
    o SQL Server permite gerenciar grandes quantidades de dados com segurança e eficiência.
  </p>

  <p>
    Quando comparado a outros bancos de dados, como MySQL, PostgreSQL e Oracle, 
    destaca-se pela forte integração com ferramentas Microsoft, sendo uma escolha 
    comum no ambiente corporativo.
  </p>

  <p>
    Entre suas aplicações práticas estão o cadastro de clientes, sistemas bancários, 
    plataformas escolares e o gerenciamento de estoque.
  </p>

    <a 
    href="https://drive.google.com/file/d/1hsGVCjRGhLuXAlT5YnJ9ITcaZWCqLG-5/view?usp=sharing" 
    target="_blank" 
    rel="noopener noreferrer"
  >
  Clique para obter informações completas
  </a>

</section>


      <footer>
        <div id="social"> 
         <div className="rs"><Database /></div>
         <div className="rs"><Server /></div>
         <div className="rs"><HardDrive /></div>
        </div>
        <small>Alunos: Lucas de Souza - Marcelle - Melissa - Davi nascimento</small>
      </footer>
      </main>
    </>
  )
}
