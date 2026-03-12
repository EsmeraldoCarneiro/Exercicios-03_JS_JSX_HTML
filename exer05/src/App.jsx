
import './App.css'
import React, { Component } from 'react';

// --- COMPONENTE FILHO ---
// 1. Criamos a classe "Aluno" que será usada dentro da Faculdade
class Aluno extends Component {
  render() {
    return (
      // Retorna a mensagem solicitada pelo enunciado
      <h2>Eu sou um Aluno.</h2>
    );
  }
}

// --- COMPONENTE PAI ---
// 2. Criamos a classe "Faculdade" que irá conter (compor) o Aluno
class Faculdade extends Component {
  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        
        {/* Seção do Enunciado Padronizada */}
        <section style={{ 
          backgroundColor: '#0e0909', 
          padding: '10px', 
          marginBottom: '20px', 
          borderLeft: '5px solid #646cff',
          color: 'white' 
        }}>
          <strong>Enunciado do Exercício:</strong>
          <p>Crie um componente de classe "Aluno" dentro de um componente de classe "Faculdade", imprimindo as mensagens correspondentes.</p>
        </section>

        <hr />

        {/* Seção da Resolução */}
        <section>
          <h2>Resolução:</h2>
          
          {/* Mensagem da Faculdade */}
          <h1>Quem está na Faculdade?</h1>
          
          {/* 3. Composição: Chamamos o componente Aluno aqui dentro */}
          <Aluno />
          
        </section>

      </div>
    );
  }
}

// 4. Exportamos o componente "Faculdade" como o principal
export default Faculdade;