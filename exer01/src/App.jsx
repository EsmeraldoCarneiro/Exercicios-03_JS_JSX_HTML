/* EXERCÍCIO:
  Faça uma aplicação React com um componente de função para imprimir 
  a seguinte mensagem no browser: "Bem-vindo à biblioteca ReactJS!"
*/

import './App.css'

// Definimos o componente principal como uma "Function Component" (Componente de Função)
function App() {
  
  // O comando 'return' determina o que será renderizado (desenhado) na tela
  return (
    /* No React, usamos chaves duplas {{ }} para estilos inline. 
       A primeira chave indica que estamos inserindo JavaScript no HTML, 
       a segunda define um objeto de estilo CSS.
    */
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      
      {/* Comentários dentro do JSX (o "HTML" do React) devem ser feitos 
          entre chaves e usando a sintaxe de bloco do JavaScript. 
      */}
      
      {/* Seção visual para exibir o contexto do exercício */}
      <section style={{ 
        backgroundColor: '#0c0606', 
        padding: '10px', 
        marginBottom: '20px', 
        borderLeft: '5px solid #646cff' 
      }}>
        <strong>Enunciado do Exercício:</strong>
        <p>Faça uma aplicação React com um componente de função para imprimir a seguinte mensagem no browser: "Bem-vindo à biblioteca ReactJS!"</p>
      </section>

      {/* Linha horizontal para separar visualmente o enunciado da resposta */}
      <hr />

      {/* Seção que contém a solução técnica solicitada pelo exercício */}
      <section>
        <h2>Resolução:</h2>
        {/* Este é o elemento principal que cumpre o objetivo do exercício */}
        <h1>Bem-vindo à biblioteca ReactJS!</h1>
      </section>

    </div>
  );
}

// O 'export default' permite que este componente seja importado e usado pelo arquivo main.jsx
export default App;
