import React from "react";
import Titulo from "./Titulo";
import Produto from "./Produto";

const Produtos = () => {
  const produtos = [
    { nome: "Notebook", propriedades: ["16gb ram", "512gb"] },
    { nome: "Smartphone", propriedades: ["2gb ram", "128gb"] },
  ];

  return (
    <>
      <Titulo cor="green" texto="Produtos" />

      <section style={{ border: "1px solid black", padding: '1rem' }}>
        {produtos
        .map(({nome}) => (
          <div>
            <h3>{nome}</h3>
            <Produto propriedades={produtos}/>
          </div>
        ))}
      </section>
    </>
  );
};

export default Produtos;
