import React from "react"

const App = () =>{
  const produtos = ['Notebook', 'Smartphone', 'Tablet'];

  //geralmente nós vamos pegar uma lista e modificar direto no jsx
  const filmes = ['Before Sunrise', 'Before Sunset', 'Before Midnight'];

  //vamos trabalhar mais com arrays de objetos
  const livros = [
    { nome: 'A Game of Thrones', ano: 1996 },
    { nome: 'A Clash of Kings', ano: 1998 },
    { nome: 'A Storm of Swords', ano: 2000 },
  ];

  return(
    <>
      <p>{produtos}</p>

      <div>
        <ul>
          {filmes.map((filme)=>(
            <li key={filme}>{filme}</li>
          ))}
        </ul>
      </div>

      <div>
        <ul>
          {livros.filter(({ano})=>(
            ano >= 1998
          ))
          .map(({nome, ano})=>(
            <li key={nome}>{nome}, {ano}</li>
          ))}
        </ul>
      </div>
    </>
  )
};

export default App;
