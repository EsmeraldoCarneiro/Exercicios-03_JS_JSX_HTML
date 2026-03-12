// 1. Importação do CSS para estilização externa do projeto
import './App.css'

// 2. Importação do React e do objeto Component para permitir o uso de Herança (POO)
import React, { Component } from 'react';

// --- COMPONENTE FILHO (Responsável pela Exibição) ---
// Criamos a classe "Cachorro". Ela é um componente genérico que espera receber dados.
class Cachorro extends Component {
  render() {
    return (
      // Container com estilo inline para manter o padrão visual
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        
        {/* Bloco de Enunciado: Estilizado com fundo escuro e borda lateral azul */}
        <section style={{ 
          backgroundColor: '#0e0909', 
          padding: '10px', 
          marginBottom: '20px', 
          borderLeft: '5px solid #646cff',
          color: 'white' 
        }}>
          <strong>Enunciado do Exercício:</strong>
          <p>Faça uma aplicação React com um componente de classe, chamado "Cachorro", com a propriedade "nome", usando props, e imprima a mensagem correspondente.</p>
        </section>

        <hr />

        {/* Seção da Resolução */}
        <section>
          <h2>Resolução:</h2>
          {/* AQUI ESTÁ A MÁGICA DAS PROPS:
              'this.props' é um objeto onde o React armazena todos os valores vindos do "Pai".
              O '.nome' deve ser exatamente igual ao nome do atributo definido na chamada do componente.
          */}
          <h1>Eu sou um Cachorro e o meu nome é {this.props.nome}.</h1>
        </section>

      </div>
    );
  }
}

// --- COMPONENTE PAI (Responsável pela Lógica/Dados) ---
// O componente App decide qual informação enviar para o componente Cachorro.
class App extends Component {
  render() {
    return (
      /* INSTANCIAÇÃO: 
         Aqui chamamos o componente <Cachorro /> e definimos a prop 'nome'.
         Como Analista, imagine isso como passar um argumento para um construtor de classe.
      */
      <Cachorro nome="Rex" />
    );
  }
}

// Exportação do componente principal para ser renderizado na tela (DOM)
export default App;