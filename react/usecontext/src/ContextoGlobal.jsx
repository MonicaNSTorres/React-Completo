import React from "react";

export const GlobalContext = React.createContext();

export const GlobalStorage = ({ children }) => {
  const [dados, setDados] = React.useState(null);
  const [dadosOriginais, setDadosOriginais] = React.useState(null);

  React.useEffect(() => {
    fetch("https://ranekapi.origamid.dev/json/api/produto/")
      .then((response) => {
        return response.json();
      })
      .then((json) => {
        setDados(json);
        setDadosOriginais(json);
      });
  }, []);

  function limparDados() {
    setDados("");
  }

  function mostrarDados() {
    setDados(dadosOriginais);
  }

  return (
    <GlobalContext.Provider value={{ dados, limparDados, mostrarDados }}>
      {children}
    </GlobalContext.Provider>
  );
};
