// 1. Importação do CSS global para aplicar estilos externos ao projeto
import './App.css'

// 2. Importação do objeto 'Component' da biblioteca React. 
// Essencial para que possamos usar Herança (POO) na criação da classe.
import React, { Component } from 'react';

// 3. Definição da Classe 'App' que estende (herda) as capacidades de um Componente React.
class App extends Component {
  
  // 4. Método obrigatório em classes: render(). 
  // Ele é o "motor" que processa o JSX e retorna o conteúdo para o navegador.
  render() {
    return (
      // 5. Div principal que serve como container, usando estilos inline (objeto JavaScript).
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        
        {/* 6. Comentário dentro do JSX: usamos chaves e a sintaxe de bloco do JS. */}
        
        {/* 7. Seção que exibe o enunciado. Note o uso de 'section' para semântica HTML. */}
        <section style={{ 
          backgroundColor: '#0e0909', // Cor de fundo escura
          padding: '10px', 
          marginBottom: '20px', 
          borderLeft: '5px solid #646cff' // Barra lateral colorida para destaque
        }}>
          <strong>Enunciado do Exercício:</strong>
          <p>Faça uma aplicação React com um componente de classe para imprimir a seguinte mensagem no browser: "Vamos aprender ReactJS?"</p>
        </section>

        {/* 8. Linha horizontal para separação visual de seções. */}
        <hr />

        {/* 9. Seção da Resolução: contém o resultado final solicitado pela questão. */}
        <section>
          <h2>Resolução:</h2>
          {/* 10. A mensagem final impressa no browser conforme o requisito. */}
          <h1>Vamos aprender ReactJS?</h1>
        </section>

      </div>
    );
  }
}

// 11. Exportação do componente para que o arquivo 'main.jsx' consiga renderizá-lo na DOM.
export default App;