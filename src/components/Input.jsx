import React from "react";

function Input(props) {
  let { type, placeholder, label ,name ,register} = props;
  return (
    <div>
      <label className="block mb-2 font-medium">{label}</label>
      <input
        {...register(name)}
        type={type}
        placeholder={placeholder}
        className="w-full border rounded-lg px-4 py-3 outline-none focus:border-blue-500"
      />
    </div>
  );
}

export default Input;
