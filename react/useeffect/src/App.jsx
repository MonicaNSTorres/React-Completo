import React from "react";
import Produto from "./Produto";

const App = () => {
  const [contar, setContar] = React.useState(0);
  const [dados, setDados] = React.useState(null);
  const [ativo, setAtivo] = React.useState(false);

  //console.log('executou fora');

  React.useEffect(() => {
    console.log("executou");
  }, []); //dependencias

  //posso ter um efeito que mude o titulo do site quando contar
  React.useEffect(() => {
    document.title = "Total " + contar;
  }, [contar]); //tem a dependencia de contar

  React.useEffect(() => {
    fetch('https://thesimpsonsapi.com/api/characters/1')
      .then((response) => {
        return response.json();
      })
      .then((json) => {
        setDados(json);
      });
  }, []); //array sem nada significa que ele vai executar uma unica vez, pois nao tem dependencia

  return (
    <>
      {//se nao tiver &&, ele tenta buscar os dados de null
        dados && (
          <div>
            <h2>{dados.name}</h2>
          </div>
      )}

      <button onClick={() => setContar(contar + 1)}>{contar}</button>

      {ativo && <Produto />}
      <button onClick={() => setAtivo(!ativo)}>Ativar</button>
    </>
  );
};

export default App;
