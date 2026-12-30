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
    <div className="absolute left-0 top-0 z-20 flex w-full flex-wrap items-center justify-between gap-x-2 gap-y-1 bg-linear-to-b from-black px-3 py-2 sm:flex-nowrap sm:gap-2 sm:px-8">
      <div className="w-24 shrink-0 self-start sm:w-36 md:w-44">
        <img src={LOGO} alt="Netflix Logo" />
      </div>
      {user && (
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-1.5 sm:flex-initial sm:gap-4">
          {showGptSearch && (
            <select
              className="max-w-20 rounded-lg bg-white px-1.5 py-2 text-xs text-black sm:max-w-none sm:px-4 sm:text-base"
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
            className="whitespace-nowrap rounded-lg bg-purple-800 px-2 py-2 text-[11px] text-white sm:px-4 sm:text-base"
            onClick={() => handleGptSearchClick()}
          >
            {showGptSearch ? "Home" : "GPT Search"}
          </button>
          <div className="h-8 w-8 shrink-0 overflow-hidden rounded-sm sm:h-12 sm:w-12">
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
            className="whitespace-nowrap rounded-md bg-red-500 px-2 py-2 text-[11px] font-bold text-white cursor-pointer sm:px-4 sm:text-base"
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
