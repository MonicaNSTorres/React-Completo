import React from 'react'

const Notificacao = () => {
  const [carrinho, setCarrinho] = React.useState(0);
  const [notificacao, setNotificacao] = React.useState(null);
  const timeoutRef = React.useRef();

  function handleClick(){
    setCarrinho(carrinho + 1);
    setNotificacao('Item adicionado ao carrinho');

    clearTimeout(timeoutRef.current);//sempre vai limpar o anterior
    timeoutRef.current = setTimeout(()=>{
        setCarrinho(null);
        setNotificacao(null);
    }, 2000)
  };

  return (
    <div>
    <p>{notificacao} {carrinho}</p>
      <button onClick={handleClick}>Adicionar Carrinho</button>
    </div>
  )
}

export default Notificacao
