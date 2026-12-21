import React from 'react'
import ProdutoExercicio from './ProdutoExercicio';

const Exercicio = () => {
// Quando o usuário clicar em um dos botões, faça um fetch do produto clicado utilizando a api abaixo
// https://ranekapi.origamid.dev/json/api/produto/notebook
// https://ranekapi.origamid.dev/json/api/produto/smartphone
// Mostre o nome e preço na tela (separe essa informação em um componente Produto.js)
// Defina o produto clicado como uma preferência do usuário no localStorage
// Quando o usuário entrar no site, se existe um produto no localStorage, faça o fetch do mesmo
  const [produto, setProduto] = React.useState(null); 

  React.useEffect(()=>{
    const produtoLocal = window.localStorage.getItem('produto');

    if(produtoLocal != null)
        setProduto(produtoLocal)
  }, []);

  React.useEffect(()=>{
    if(produto != null)//somente se produto for diferente de nulo, vai salvar no localstorage

    window.localStorage.setItem('produto', produto)
  }, [produto]);
  
  function handleClick({target}){
    setProduto(target.innerText.toLowerCase());
  };

  return (
    <div>
      <h1>Preferencia: {produto}</h1>
      <button style={{marginRight: '2rem'}} onClick={handleClick}>Notebook</button>
      <button onClick={handleClick}>SmartPhone</button>

      <ProdutoExercicio produto={produto}/>
    </div>
  )
}

export default Exercicio;
