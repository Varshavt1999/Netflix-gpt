import { signOut } from "firebase/auth";
import React, { useEffect } from "react";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { onAuthStateChanged } from "firebase/auth";
import { LOGO, SUPPORTED_LANGUAGES, USER_AVATAR } from "../utils/constants";
import { toggleGptSearchView } from "../utils/gptSlice";
import { changeLanguage } from "../utils/configSlice";
import lang from "../utils/languageConstants";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const langKey = useSelector((store) => store.config.lang);
  const user = useSelector((store) => store.user);
  const showGptSearch = useSelector((store) => store.gpt.showGptSearch);
  const handleSigout = () => {
    signOut(auth)
      .then(() => {
        dispatch(removeUser());
      })
      .catch((error) => {
        navigate("/error");
      });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(addUser({ uid, email, displayName, photoURL }));
        navigate("/browse");
      } else {
        // User is signed out
        dispatch(removeUser());
        navigate("/");
      }
    });
    // unsubscribe from the listener when the component unmounts
    return () => unsubscribe();
  }, []);

  const handleGptSearchClick = () => {
    dispatch(toggleGptSearchView());
  };

  const handleLanguageChange = (event) => {
    const selectedLanguage = event.target.value;
    dispatch(changeLanguage(selectedLanguage));
  };
  return (
    <div className="absolute w-screen left-0 top-0 z-20 px-8 py-2 bg-linear-to-b from-black flex justify-between">
      <div className="w-44">
        <img src={LOGO} alt="Netflix Logo" />
      </div>
      {user && (
        <div className="flex gap-4 align-center items-center">
          {showGptSearch && (
            <select
              className="py-2 px-4 bg-white text-black rounded-lg"
              onChange={handleLanguageChange}
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          )}

          <button
            className="py-2 px-4 bg-purple-800 text-white rounded-lg"
            onClick={() => handleGptSearchClick()}
          >
            {showGptSearch ? "Home" : "GPT Search"}
          </button>
          <div className="w-12 h-12 rounded-sm overflow-hidden">
            <img
              src={user?.photoURL || USER_AVATAR}
              alt={
                user?.displayName
                  ? `${user.displayName} profile`
                  : "User profile"
              }
              className="h-full w-full object-cover"
            />
          </div>

          <button
            className="bg-red-500 px-4 py-2 rounded-md text-white font-bold cursor-pointer"
            onClick={() => handleSigout()}
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
