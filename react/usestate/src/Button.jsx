import React from "react";

const Button = ({ texto, onClick }) => {
  return (
    <div>
      <button
        onClick={onClick}
        style={{
          margin: "10px 5px",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {texto}
      </button>
    </div>
  );
};

export default Button;
