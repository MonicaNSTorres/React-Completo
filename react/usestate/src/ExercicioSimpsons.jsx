import React from "react";
import Button from "./Button";

// Pesquise/teste os endpoints de personagens na API dos Simpsons para:
// - Homer
// - Marge
// - Lisa
// Regras:
// 1. 3 botões lado a lado (Homer, Marge, Lisa)
// 2. Fetch ao clicar no botão
// 3. Mostrar apenas um personagem por vez
// 4. Mostrar "Carregando..." durante o fetch

const ExercicioSimpsons = () => {
  const [dados, setDados] = React.useState(null);
  const [carregando, setCarregando] = React.useState(null);

  async function handleClick(personagem) {
    setCarregando(true);
    setDados(null);

    try {
      const api = await fetch(
        `https://thesimpsonsapi.com/api/characters/${personagem}`,
      );
      const apiJson = await api.json();

      setDados(apiJson);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <>
      <div>
        <Button texto="Homer" onClick={()=> handleClick(1)} />

        <Button texto="Marge" onClick={()=> handleClick(2)} />

        <Button texto="Lisa" onClick={()=> handleClick(4)} />
      </div>

      {carregando && <p>Carregando...</p>}

      {!carregando && dados && (
        <div>
          <h2>Nome: {dados.name}</h2>
          <p>Ocupação: {dados.occupation}</p>
          <p>Idade: {dados.age}</p>
          <p>Descrição: {dados.description}</p>
          <img src={`https://cdn.thesimpsonsapi.com/500${dados.portrait_path}`} />
          
        </div>
      )}
    </>
  );
};

export default ExercicioSimpsons;
