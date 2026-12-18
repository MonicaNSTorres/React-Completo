import React from "react"
import ButtonModal from "./ButtonModal";
import Modal from "./Modal";

function App() {
  const [ativo, setAtivo] = React.useState(false);
  const [dado, setDado] = React.useState({nome: 'Mônica', idade: 27});

  const [modal, setModal] = React.useState(false);

  const [item, setItem] = React.useState('Teste');

  function handleClick(){
    setAtivo(!ativo);
    setDado({...dado, faculdade: 'Possui faculdade'});
  };

  function handleItem(){
    setItem('Outro');
  };

  return (
    <>
      <div> 
        <h1>App React</h1>

        <button onClick={handleClick}>
          {ativo ? 'Ativo' : 'Inativo'}
        </button>

        <p>{dado.nome}</p>
        <p>{dado.idade}</p>
        <p>{dado.faculdade}</p>
      </div>

      <div>
        <Modal modal={modal} setModal={setModal}/>
        <ButtonModal setModal={setModal}/>
      </div>

      <p>{item}</p>
      <button onClick={handleItem}>Clique</button>
    </>
  )
}

export default App
