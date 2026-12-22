import React from "react";

const Botao = ({ texto, onClick }) => {
  return (
    <div>
      <button style={{ marginBottom: "2rem" }} onClick={onClick}>
        {texto}
      </button>
    </div>
  );
};

export default Botao;
