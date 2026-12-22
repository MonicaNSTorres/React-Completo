import React from "react";
import Botao from "./Botao";

/*
Mini-desafio: useRef e useState com um <iframe>

Crie um componente em React que tenha um único botão para alternar o vídeo exibido num <iframe> entre dois links de embed do YouTube, mantendo a referência do elemento no DOM:

    Use useState para guardar o URL atual do vídeo e atualizar o src do <iframe> quando o botão for clicado.

    Mantenha useRef ligado ao <iframe> por meio de ref={iframe}.

    Use useEffect (observando o estado do URL) para imprimir no console o valor atualizado de iframe.current?.src após cada troca.
*/

const App = () => {
  const iframe = React.useRef(null);

  const video_a = "https://www.youtube.com/embed/Zr1g1KqZaYY?si=Z4I2A0mraE4tE1Ca";
  const video_b = "https://www.youtube.com/embed/AltqAPZzAqo?si=iiR6zhSFRKCxfitW";

  const [urlVideo, setUrlVideo] = React.useState(video_a);

  React.useEffect(() => {
    console.log(iframe.current?.src);
  }, [urlVideo]);

  function handleClick() {
    setUrlVideo((atual)=>(
      atual === video_a ? video_b : video_a
    ))
  };

  return (
    <>
      <Botao texto={"Clique"} onClick={handleClick}/>

      <iframe
        width="560"
        height="315"
        src={urlVideo}
        ref={iframe}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
    </>
  );
};

export default App;
