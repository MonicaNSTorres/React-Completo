import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Form from "./Form/Form";

//props, são as propriedades que defino em um component, uma variavel
const Titulo = ({cor, texto}) =>{
  return(
    <>
      <h1 style={{color: cor}}>{texto}</h1>
    </>
  )
}

//children
//se utilizarmos o componente abrindo e fechando o mesmo, o conteúdo interno deste será acessado 
//através da propriedade children
const Paragrafo = ({cor, texto, children}) =>{
  return(
    <>
      <p style={{color: cor}}>{texto}, {children}</p>
    </>
  )
}

//rest e spread
//vai ser usado, por que dá a liberdade de passar quantas propriedades quiser, sem precisar digitar

const App = () => {
  return (
    <>
      <Header />
      <p>Olá mundo</p>
      <Titulo cor="red" texto="Meu titulo 1"/>
      <Titulo cor="blue" texto="Meu titulo 2"/>

      <div>
        <Paragrafo cor="purple" texto="texto do paragrafo">
          <p>esse é o children</p>
        </Paragrafo>
      </div>

      <Form />
      <Footer />
    </>
  );
};

export default App;
