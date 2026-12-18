import React from "react";

const Modal = ({ modal, setModal }) => {
  if (modal === true) {
    return (//se for verdadeiro retorna isso
      <div>
        Esse é um modal.
        <button onClick={() => setModal(false)}>Fechar</button>
      </div>
    );
  }
  return null;//se for falso, não retorna nada
};

export default Modal;
