import React from "react";

export const GlobalContext = React.createContext();

export const GlobalStorage = ({ children }) => {
  const [dados, setDados] = React.useState(null);
  const [dadosOriginais, setDadosOriginais] = React.useState(null);
  const [carregando, setCarregando] = React.useState(null);

  React.useEffect(()=>{
    setCarregando(true);

    fetch('../../public/dados/chihuahuas.json')
    .then((response)=>{
        return response.json();
    })
    .then((json)=>{
        setDados(json);
        setDadosOriginais(json);
        setCarregando(false);
    })
  }, []);

  function limparDados() {
    setDados("");
  }

  function mostrarDados() {
    setDados(dadosOriginais);
  }

  return(
    <GlobalContext.Provider value={{dados, limparDados, mostrarDados }}>
        {children}
    </GlobalContext.Provider>
  )
};
