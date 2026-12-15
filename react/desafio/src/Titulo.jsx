import React from 'react'

const Titulo = ({texto, cor}) => {
  return (
    <div>
      <h1 style={{color: cor}}>{texto}</h1>
    </div>
  )
}

export default Titulo
