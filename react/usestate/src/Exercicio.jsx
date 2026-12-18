import React from "react";
import Button from "./Button";

// Os links abaixo puxam dados de um produto em formato JSON
// https://ranekapi.origamid.dev/json/api/produto/tablet
// https://ranekapi.origamid.dev/json/api/produto/smartphone
// https://ranekapi.origamid.dev/json/api/produto/notebook
// Crie uma interface com 3 botões, um para cada produto.
// Ao clicar no botão faça um fetch a api e mostre os dados do produto na tela.
// Mostre apenas um produto por vez
// Mostre a mensagem carregando... enquanto o fetch é realizado

const Exercicio = () => {
  const [dados, setDados] = React.useState(null);
  const [carregando, setCarregando] = React.useState(null);

  async function buscarProduto(produto) {
    setCarregando(true);
    setDados(null);

    try {
      const responseDados = await fetch(
        `https://ranekapi.origamid.dev/json/api/produto/${produto}`,
      );
      const jsonDados = await responseDados.json();
      setDados(jsonDados);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <>
      <div style={{ display: "flex", gap: "10 px", marginBottom: "10 px" }}>
        <Button texto="tablet" onClick={() => buscarProduto("tablet")} />

        <Button
          texto="smartphone"
          onClick={() => buscarProduto("smartphone")}
        />

        <Button texto="notebook" onClick={() => buscarProduto("notebook")} />
      </div>

      <p>{carregando && "carregando..."}</p>

      {!carregando && dados && (
        <div>
          <h1>{dados.nome}</h1>
          <p>R$ {dados.preco}</p>
          <p>{dados.descricao}</p>
          {dados.fotos && dados.fotos[0] && (
            <img src={dados.fotos[0].src} alt={dados.fotos[0].titulo} />
          )}
        </div>
      )}
    </>
  );
};

export default Exercicio;
