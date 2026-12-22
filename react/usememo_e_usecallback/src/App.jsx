import React from "react";

function operacaoLenta(){
  let c;
  for(let i = 0; i < 100000000; i++){
    c = i + i/10;
  }
  return c;
}

const App = () => {
  //useMemo memoriza um valor, evitando a recriação do mesmo todas as vezes em que um componente for atualizado
  const [contar, setContar] = React.useState(0);

  const valor = React.useMemo(() => operacaoLenta(), []);
  console.log(valor);

  return (
    <>
      <button onClick={()=> setContar(contar + 1)}>{contar}</button>
    </>
  );
};

export default App;
