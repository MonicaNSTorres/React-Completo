import React from "react";
import { GlobalStorage } from "./GlobalContext";
import Produto from "./Produto";


const App = () => {
  //useContext permite que possamos passar um estado entre components, sem a necessidade de usar propriedades

  return (
    <>
      <GlobalStorage>
        <Produto />
      </GlobalStorage>
    </>
  );
};

export default App;
