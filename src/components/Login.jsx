import React, { useRef, useState } from "react";
import Header from "./Header";
import { checkValidatedata } from "../utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { addUser } from "../utils/userSlice";
import { useDispatch } from "react-redux";
import { BANNER_IMAGE, USER_AVATAR } from "../utils/constants";
const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const name = useRef(null);
  const email = useRef(null);
  const password = useRef(null);
  const dispatch = useDispatch();
  const toggleSignupForm = () => {
    setIsSignInForm(!isSignInForm);
  };
  const handleButtonClick = (e) => {
    e.preventDefault();
    const message = checkValidatedata(
      email.current.value,
      password.current.value,
    );
    setErrorMessage(message || "");
    if (message) return;
    if (!isSignInForm) {
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;
          updateProfile(user, {
            displayName: name.current.value,
            photoURL: USER_AVATAR,
          })
            .then(() => {
              const { uid, email, displayName, photoURL } = auth.currentUser;
              dispatch(addUser({ uid, email, displayName, photoURL }));
            })
            .catch((error) => {
              setErrorMessage(error.message);
            });
          
          
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "-" + errorMessage);
        });
    } else {
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
          navigate("/browse");
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "-" + errorMessage);
        });
    }
  };
  return (
    <div>
      <Header />
      <div className="absolute inset-0 h-screen overflow-hidden">
        <img
          src={BANNER_IMAGE}
          alt="Netflix Logo"
          className="h-full w-full object-cover"
        />
      </div>
      <form
        className="fixed left-1/2 top-1/2 z-10 flex max-h-[calc(100dvh-6rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-3 overflow-y-auto rounded-md bg-black/80 p-4 sm:gap-4 sm:p-8"
        onSubmit={handleButtonClick}
      >
        <h1 className="w-full text-left text-3xl font-semibold text-white">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h1>
        {!isSignInForm && (
          <input
            type="text"
            ref={name}
            placeholder="Full name"
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-red-600"
          />
        )}
        <input
          type="email"
          ref={email}
          placeholder="Email"
          className="w-full px-4 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-red-600"
        />
        <input
          type="password"
          ref={password}
          placeholder="Password"
          className="w-full px-4 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-red-600"
        />
        {!isSignInForm && (
          <p className="w-full text-xs text-gray-400">
            Use at least 8 characters, including an uppercase letter, a
            lowercase letter, and a number (for example, Netflix123).
          </p>
        )}
        {errorMessage && (
          <p role="alert" className="w-full text-sm text-red-400">
            {errorMessage}
          </p>
        )}
        <button
          type="submit"
          className="w-full cursor-pointer px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700"
        >
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>
        <p className="w-full text-left text-sm text-gray-400">
          {isSignInForm ? "New to Netflix?" : "Already a member?"}{" "}
          <button
            type="button"
            onClick={toggleSignupForm}
            className="cursor-pointer font-semibold text-white hover:underline"
          >
            {isSignInForm ? "Sign up now" : "Sign in now"}
          </button>
          .
        </p>
        <p className="w-full text-left text-xs text-gray-400">
          This page is protected by Google reCAPTCHA to ensure you’re not a bot.{" "}
          <a
            href="https://www.google.com/recaptcha/about/"
            target="_blank"
            rel="noreferrer"
            className="cursor-pointer text-blue-400 hover:underline"
          >
            Learn more
          </a>
          .
        </p>
      </form>
    </div>
  );
};

export default Login;
