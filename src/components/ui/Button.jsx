import React from "react";

function Button(props) {
  const { text, variant } = props;

  let color =
    variant == "primary" ? "bg-zinc-200 text-black" : "bg-zinc-800 text-white";
  return (
    <button
      className={`px-3 cursor-pointer font-semibold py-1 rounded ${color}`}
    >
      {text}
    </button>
  );
}

export default Button;
