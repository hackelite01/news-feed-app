import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { login } from "../api/user";

import LoginSVG from "../assets/login.svg";
import AppLogo from "../assets/logo.png";

import { Button, Image, Input } from "@nextui-org/react";
import { HiEye, HiEyeSlash } from "react-icons/hi2";

export default function Login() {
  const navigateTo = useNavigate();
  const [user, setUser] = useState({ username: "", password: "" });
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);

  const handleLogin = async () => {
    login(user)
      .then((response) => {
        navigateTo("/");
      })
      .catch((error) => {
        toast.error("Something went wrong");
      });
  };

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50 flex font-spartan justify-center text-center">
      {/* Left Side - Illustration */}
      <div className="w-3/5 h-screen md:flex hidden justify-center items-center relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/30 to-blue-700/30"></div>
        <div className="relative z-10 text-center px-12">
          <div className="mb-8 flex justify-center">
            <div className="bg-white p-6 rounded-2xl shadow-2xl">
              <svg className="w-24 h-24 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z"></path>
                <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z"></path>
              </svg>
            </div>
          </div>
          <h1 className="text-6xl font-bold text-white mb-4">TrustNews</h1>
          <p className="text-2xl text-blue-50 font-light mb-8">Your Source for Verified News</p>
          <div className="flex items-center justify-center gap-4 text-white">
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
              </svg>
              <span className="font-medium">Verified Sources</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
              </svg>
              <span className="font-medium">Reliable</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
              </svg>
              <span className="font-medium">Trusted</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="md:w-2/5 w-full p-12 bg-white h-screen flex flex-col justify-center text-start shadow-lg border-l border-slate-200">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-blue-500 p-3 rounded-xl shadow-md">
            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z"></path>
              <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z"></path>
            </svg>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-800">TrustNews</h2>
            <p className="text-xs text-slate-500 font-medium">Verified News Platform</p>
          </div>
        </div>

        {/* Welcome Text */}
        <div className="text-3xl font-bold text-slate-800 mb-2">Welcome Back</div>
        <div className="text-base text-slate-600 font-medium mb-8">
          Sign in to access your personalized news feed from trusted sources worldwide.
        </div>

        {/* Form */}
        <div className="flex flex-col flex-wrap md:flex-nowrap gap-5">
          <Input
            id="username"
            isClearable
            type="text"
            label="Username"
            variant="bordered"
            placeholder="Enter your username"
            classNames={{
              input: "text-slate-700",
              label: "text-slate-700 font-semibold",
              inputWrapper: "border-2 border-slate-200 hover:border-blue-500 focus-within:!border-blue-600"
            }}
            onValueChange={(value) =>
              setUser((user) => ({ ...user, username: value }))
            }
          />
          <Input
            id="password"
            label="Password"
            variant="bordered"
            placeholder="Enter your password"
            classNames={{
              input: "text-slate-700",
              label: "text-slate-700 font-semibold",
              inputWrapper: "border-2 border-slate-200 hover:border-blue-500 focus-within:!border-blue-600"
            }}
            endContent={
              <button
                className="focus:outline-none"
                type="button"
                onClick={toggleVisibility}
              >
                {isVisible ? (
                  <HiEyeSlash className="text-2xl text-slate-400 pointer-events-none" />
                ) : (
                  <HiEye className="text-2xl text-slate-400 pointer-events-none" />
                )}
              </button>
            }
            type={isVisible ? "text" : "password"}
            onValueChange={(value) =>
              setUser((user) => ({ ...user, password: value }))
            }
          />
          <Button 
            className="text-lg font-bold bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 border-b-2 border-blue-700 h-12"
            onClick={handleLogin}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1zm7.707 3.293a1 1 0 010 1.414L9.414 9H17a1 1 0 110 2H9.414l1.293 1.293a1 1 0 01-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0z" clipRule="evenodd"></path>
            </svg>
            <span>Sign In Securely</span>
          </Button>
          
          {/* Divider */}
          <div className="flex items-center gap-4 my-2">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span className="text-sm text-slate-500 font-medium">OR</span>
            <div className="flex-1 h-px bg-slate-200"></div>
          </div>

          {/* Sign Up Link */}
          <div className="flex flex-row justify-center items-center bg-blue-50 p-4 rounded-lg border border-blue-200">
            <p className="pr-2 text-slate-700 font-medium">New to TrustNews?</p>
            <Link className="text-blue-600 font-bold hover:text-blue-700 underline" to={"/signup"}>
              Create Account
            </Link>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 pt-6 border-t border-slate-200">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-500">6</div>
              <div className="text-xs text-slate-600 font-medium">Verified Sources</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-500">24/7</div>
              <div className="text-xs text-slate-600 font-medium">News Updates</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-500">100%</div>
              <div className="text-xs text-slate-600 font-medium">Reliable</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
