import React from "react";

const Produto = ({propriedades}) => {
  const produtos = [
    { nome: "Notebook", propriedades: ["16gb ram", "512gb"] },
    { nome: "Smartphone", propriedades: ["2gb ram", "128gb"] },
  ];

  return <div>
    {produtos.map(({propriedades})=>(
        <ul>
            <li>{propriedades}</li>
        </ul>
    ))}

  </div>;
};

export default Produto;
