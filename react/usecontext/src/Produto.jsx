import React from "react";
import { GlobalContext } from "./ContextoGlobal";

const Produto = () => {
  const global = React.useContext(GlobalContext);

  if (!global.dados)
    return <button onClick={() => global.mostrarDados()}>Mostrar</button>;

  return (
    <>
      <ul>
        {global.dados.map((dado, id) => (
          <li key={id}>{dado.nome}</li>
        ))}
      </ul>

      <button onClick={() => global.limparDados()}>Limpar</button>
    </>
  );
};

export default Produto;
