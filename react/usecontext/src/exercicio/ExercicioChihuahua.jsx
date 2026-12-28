// ExercicioChihuahua.jsx
import React from 'react';
import { GlobalStorage } from './ContextoGlobal';
import Produto from './Produto';
// Utilize um Contexto Global (ex.: ChihuahuaContext.jsx) para carregar
// os dados de um JSON/API de Chihuahuas assim que o app montar:
// - Pode usar um arquivo local (ex.: ./dados/chihuahuas.json) ou endpoint
//   compatível com o formato de lista de objetos (ex.: { id, nome, pelagem, pesoKg })
// - Armazene a lista no contexto global e exponha para os componentes filhos
// - Crie uma função `limparLista` que zera os dados visíveis (voltando para null)
// - Crie uma função `restaurarLista` que recupera os dados originais sem novo fetch
// - Exponha também um estado `carregando` (boolean) para feedback de UI
// - Separe a apresentação em um componente filho (ex.: ListaChihuahuas.jsx)

const ExercicioChihuahua = () => {
  return (
    <GlobalStorage>
        <Produto />
    </GlobalStorage>
  )
};

export default ExercicioChihuahua;