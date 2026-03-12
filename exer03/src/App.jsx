import './App.css'
import React, { Component } from 'react';

// 1. Criamos o componente de classe chamado "Bola"
class Bola extends Component {
  
  // 2. O constructor é o primeiro método executado quando a classe é criada.
  // Ele serve para inicializar o estado (state) e outras configurações.
  constructor(props) {
    // super(props) é obrigatório para herdar as funcionalidades do React.Component
    super(props);
    
    // 3. Inicializamos o objeto 'state' com a propriedade 'material'
    this.state = {
      material: "couro"
    };
  }

  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        
        {/* Seção do Enunciado Padronizada */}
        <section style={{ 
          backgroundColor: '#0e0909', 
          padding: '10px', 
          marginBottom: '20px', 
          borderLeft: '5px solid #646cff',
          color: 'white' // Adicionado para contraste com o fundo escuro
        }}>
          <strong>Enunciado do Exercício:</strong>
          <p>Crie um componente de classe "Bola" com constructor e propriedade "material" (couro) no state, imprimindo a mensagem correspondente.</p>
        </section>

        <hr />

        {/* Seção da Resolução */}
        <section>
          <h2>Resolução:</h2>
          {/* 4. Acessamos o valor do estado usando 'this.state.material' */}
          <h1>Eu tenho uma Bola de {this.state.material}.</h1>
        </section>

      </div>
    );
  }
}

// Exportamos o componente Bola (que agora é o nosso componente principal)
export default Bola;