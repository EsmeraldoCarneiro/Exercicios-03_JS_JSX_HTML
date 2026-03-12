import './App.css'
import React, { Component } from 'react';
import Janela from './Janela';
import Porta from './Porta';

class App extends Component {
  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        
        <section style={{ 
          backgroundColor: '#0e0909', 
          padding: '10px', 
          marginBottom: '20px', 
          borderLeft: '5px solid #646cff',
          color: 'white' 
        }}>
          <strong>Enunciado do Exercício:</strong>
          <p>Crie 3 componentes de classe (Casa, Porta, Janela) em arquivos separados (.jsx), onde a Casa utiliza os outros dois.</p>
        </section>

        <hr />

        <section>
          <h2>Resolução:</h2>
          <h1>Eu sou uma Casa.</h1>
          <Janela />
          <Porta />
        </section>

      </div>
    );
  }
}

export default App;