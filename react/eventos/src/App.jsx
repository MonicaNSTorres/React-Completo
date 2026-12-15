import React from "react"

const App = () =>{
  //posso passar a função não somente com onClick no botão, mas tambem com o nome do evento:
  //exemplo: onMouseMove={handleClick}
  function handleClick(target){
    console.log(event.target.innerText)
  }

  function fraseClick(target){
    console.log(event.target.innerText)
  }

  return(
    <>
      <button onClick={handleClick} onMouseMove={handleClick}>Camisa</button>

      <div style={{margin: '5rem 0rem'}}>
        <p>posso executar uma função anonima direto no evento:</p>
        <button onClick={({target})=> target.classList.toggle('ativo')}>
          Ativar
        </button>
      </div>

      <div>
        
      </div>
      
    </>
  )
};

export default App;
