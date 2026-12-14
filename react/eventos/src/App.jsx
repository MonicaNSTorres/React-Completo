import React from "react"

const App = () =>{
  function handleClick(target){
    console.log(event.target.innerText)
  }

  function fraseClick(target){
    console.log(event.target.innerText)
  }

  return(
    <>
      <button onClick={handleClick}>Camisa</button>

      <div style={{margin: '5rem 0rem'}}>
        <button onClick={({target})=> target.classList.toggle('ativo')}>
          Ativar
        </button>
      </div>
      
    </>
  )
};

export default App;
