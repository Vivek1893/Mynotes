import axios from "axios";
// eslint-disable-next-line no-unused-vars
import React, { useState } from "react";
import { setUserData } from "../Redux/slices/user-slice";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");

  const loginUser = async (e) => {
    e.preventDefault();
    try {
      const user = { userEmail, userPassword };
      const result = await axios.post("http://localhost:6969/auth/login", user);

      if (result.data.status === "Error") {
        toast.error("Wrong credentials!");
        navigate("/login");
      } else {
        toast.success("Login Successful!");
        dispatch(setUserData(result.data));
        navigate("/");
      }
    } catch (error) {
      console.error("Cannot Login the User: ", error);
      toast.error("Something went wrong. Try again!");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500">
      <div className="w-full max-w-[420px] rounded-xl bg-white p-8 shadow-2xl">
        <h1 className="mb-6 text-center text-3xl font-bold text-gray-800">Login</h1>
        <form className="flex flex-col gap-5" onSubmit={loginUser}>
          <div className="flex flex-col">
            <label className="mb-1 font-semibold text-gray-700" htmlFor="userEmail">Email</label>
            <input
              type="email"
              id="userEmail"
              name="userEmail"
              className="w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500"
              placeholder="your.email@example.com"
              onChange={(e) => setUserEmail(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-col">
            <label className="mb-1 font-semibold text-gray-700" htmlFor="userPassword">Password</label>
            <input
              type="password"
              id="userPassword"
              name="userPassword"
              className="w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500"
              placeholder="*********"
              onChange={(e) => setUserPassword(e.target.value)}
              required
            />
          </div>
          <button
            className="rounded-lg bg-blue-600 px-6 py-3 font-bold text-white transition duration-300 hover:bg-blue-700"
            type="submit"
          >
            Log In
          </button>
        </form>

        <div className="mt-4 flex justify-between text-sm text-gray-700">
          <p>New to MyNotes?</p>
          <Link to="/signup" className="font-bold text-blue-600 hover:underline">
            Create an account
          </Link>
        </div>
      </div>
      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
};

export default Login;
