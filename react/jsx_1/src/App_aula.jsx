import React from "react"

const App = () =>{
  //o grande poder do JSX vem quando a gente começa a poder utilizar dentro do html, funções de JS.
  const items = {
    nome: 'Mônica',
    idade: 27,
    aleatorio: Math.random(),
    titulo: <h1>Titulo</h1>,
  };

  const ativo = true;

  function maiorIdade(idade){
    if(idade >= 18){
      console.log('maior de idade');
    }else{
      console.log('menor de idade');
    }
  };

  const hoje = new Date().getDate();

  //pode passar style, porem com camelCase
  const estiloP = {
    color: 'blue',
    fontSize: '5rem',
  };

  //uma das vantagens do JSX é que posso passar atributo.
  //em react, class nós passamos como className.
  //react restrict mode serve para quando eu quero passar mais de uma tag. <></>
  return(
    <>
     <a className="site" href="https://www.origamid.com" title="site">Origamid</a>

     <div>
        <label htmlFor="nome">Nome</label>
        <input type="text" id="nome"/>
     </div>

     <div>
        <p>{items.nome}</p>
        <p>{items.aleatorio * 250}</p>

        <p className={ativo ? 'ativo' : 'inativo'}>{items.aleatorio}</p>

        {items.titulo}

        <p>{maiorIdade(18)}</p>

        <p style={estiloP}>{`Hoje é dia: ${hoje}`}</p>
     </div>
    </>
  );
};

export default App
