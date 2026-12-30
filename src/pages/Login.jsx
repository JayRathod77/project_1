import React, { useContext } from "react";
import Input from "../components/Input";
import { useForm } from "react-hook-form";
import { userContext } from "../App";
import { useNavigate } from "react-router";

function Login() {
  let { handleSubmit, register, reset } = useForm();
  let navigate = useNavigate()
  let { user, setUser } = useContext(userContext);
  function handleData(data) {
    setUser(data);
    reset();
    navigate('/')
  }
  return (
    <div className="h-[calc(100vh-80px)] flex justify-center items-center bg-gray-50 px-4">
      {" "}
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-3xl font-bold text-center mb-2">Welcome Back</h1>

        <p className="text-gray-500 text-center mb-8">Login to your account</p>

        <form
          onSubmit={handleSubmit(handleData)}
          className="flex flex-col gap-5"
        >
          <Input
            register={register}
            name="email"
            label="Email"
            type="email"
            placeholder="Enter your email"
          />
          <Input
            register={register}
            name="password"
            label="Password"
            type="password"
            placeholder="Enter your password"
          />

          <button
            type="submit"
            className="w-full cursor-pointer bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-500 mt-6">
          Don't have an account?
          <span className="text-blue-600 font-semibold cursor-pointer ml-1">
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
