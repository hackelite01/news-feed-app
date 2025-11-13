import { useState } from "react";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";

import { createAccount } from "../api/user";

import SignUpSVG from "../assets/sign-up.svg";
import AppLogo from "../assets/logo.png";

import { Button, Image, Input } from "@nextui-org/react";
import { HiEye, HiEyeSlash } from "react-icons/hi2";

export default function SignUp() {
  const [user, setUser] = useState({
    username: "",
    password: "",
    confirm_password: "",
  });
  const [isVisible, setIsVisible] = useState(false);
  const [isFormValid, setIsFormValid] = useState(true);

  const toggleVisibility = () => setIsVisible(!isVisible);
  const navigateTo = useNavigate();

  const handleSignUp = () => {
    if (!user.username || !user.password || !user.confirm_password) {
      setIsFormValid(false);
      return;
    }
    const isPasswordValid = user.password === user.confirm_password;
    if (!isPasswordValid) {
      setIsFormValid(false);
      return;
    }
    createAccount(user)
      .then((response) => {
        console.log(response);
        navigateTo("/login");
      })
      .catch((error) => {
        console.log(error);
        if (error.request.status === 400) {
          toast.error("Username already exists.");
          return;
        }
        toast.error("Something went wrong when creating a new user.");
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
          <h1 className="text-6xl font-bold text-white mb-4">Join TrustNews</h1>
          <p className="text-2xl text-blue-50 font-light mb-8">Access Premium Verified News Sources</p>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 border border-white/30">
            <h3 className="text-xl font-bold text-white mb-4">What You'll Get:</h3>
            <div className="space-y-3 text-left">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                </svg>
                <div>
                  <p className="text-white font-semibold">6 Premium News Sources</p>
                  <p className="text-blue-50 text-sm">BBC, CNN, Reuters, Al Jazeera, NPR, The Guardian</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                </svg>
                <div>
                  <p className="text-white font-semibold">Personalized News Feed</p>
                  <p className="text-blue-50 text-sm">Filter by category, language, and source</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                </svg>
                <div>
                  <p className="text-white font-semibold">100% Free Forever</p>
                  <p className="text-blue-50 text-sm">No hidden fees, no credit card required</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - SignUp Form */}
      <div className="md:w-2/5 w-full p-12 bg-white h-screen flex flex-col justify-center text-start shadow-lg border-l border-slate-200 overflow-y-auto">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-6">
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
        <div className="text-3xl font-bold text-slate-800 mb-2">Create Account</div>
        <div className="text-base text-slate-600 font-medium mb-6">
          Join TrustNews and get access to verified news from trusted sources worldwide.
        </div>

        {/* Form */}
        <div className="flex flex-col flex-wrap md:flex-nowrap gap-4">
          <Input
            id="username"
            isClearable
            type="text"
            label="Username"
            variant="bordered"
            placeholder="Choose a username"
            isInvalid={!isFormValid}
            classNames={{
              input: "text-slate-700",
              label: "text-slate-700 font-semibold",
              inputWrapper: "border-2 border-slate-200 hover:border-blue-500 focus-within:!border-blue-600 data-[invalid=true]:border-red-500"
            }}
            errorMessage={!isFormValid && "Please enter a valid username"}
            onValueChange={(value) =>
              setUser((user) => ({ ...user, username: value }))
            }
          />
          <Input
            id="password"
            label="Password"
            variant="bordered"
            placeholder="Create a strong password"
            isInvalid={!isFormValid}
            classNames={{
              input: "text-slate-700",
              label: "text-slate-700 font-semibold",
              inputWrapper: "border-2 border-slate-200 hover:border-blue-500 focus-within:!border-blue-600 data-[invalid=true]:border-red-500"
            }}
            errorMessage={!isFormValid && "Passwords must match"}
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
          <Input
            id="confirm_password"
            label="Confirm Password"
            variant="bordered"
            placeholder="Re-enter your password"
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
            isInvalid={!isFormValid}
            classNames={{
              input: "text-slate-700",
              label: "text-slate-700 font-semibold",
              inputWrapper: "border-2 border-slate-200 hover:border-blue-500 focus-within:!border-blue-600 data-[invalid=true]:border-red-500"
            }}
            errorMessage={!isFormValid && "Passwords must match"}
            type={isVisible ? "text" : "password"}
            onValueChange={(value) =>
              setUser((user) => ({ ...user, confirm_password: value }))
            }
          />
          <Button 
            className="text-lg font-bold bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 border-b-2 border-blue-700 h-12 mt-2"
            onClick={handleSignUp}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
            </svg>
            <span>Create Account</span>
          </Button>
          
          {/* Divider */}
          <div className="flex items-center gap-4 my-2">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span className="text-sm text-slate-500 font-medium">OR</span>
            <div className="flex-1 h-px bg-slate-200"></div>
          </div>

          {/* Login Link */}
          <div className="flex flex-row justify-center items-center bg-blue-50 p-4 rounded-lg border border-blue-200">
            <p className="pr-2 text-slate-700 font-medium">Already have an account?</p>
            <Link className="text-blue-600 font-bold hover:text-blue-700 underline" to={"/login"}>
              Sign In
            </Link>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
            </svg>
            <div>
              <p className="text-sm font-semibold text-slate-800">Your data is secure</p>
              <p className="text-xs text-slate-600 mt-1">We use industry-standard encryption to protect your information.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
