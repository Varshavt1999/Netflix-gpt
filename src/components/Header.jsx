import { signOut } from "firebase/auth";
import React, { useEffect } from "react";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { onAuthStateChanged } from "firebase/auth";
import { LOGO, USER_AVATAR } from "../utils/constants";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);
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
        const {uid, email, displayName, photoURL} = user;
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

  return (
    <div className="absolute w-screen left-0 top-0 z-20 px-8 py-2 bg-linear-to-b from-black flex justify-between">
      <div className="w-44">
        <img
          src={LOGO}
          alt="Netflix Logo"
        />
      </div>
      {user && (
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-sm overflow-hidden">
            <img
              src={
                user?.photoURL ||
                USER_AVATAR
              }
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
