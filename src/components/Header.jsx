import { signOut } from "firebase/auth";
import React from "react";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeUser } from "../utils/userSlice";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);
  const handleSigout = () => {
    signOut(auth)
      .then(() => {
        dispatch(removeUser());
        navigate("/");
      })
      .catch((error) => {
        navigate("/error");
      });
  };
  return (
    <div className="absolute w-screen left-0 top-0 z-20 px-8 py-2 bg-linear-to-b from-black flex justify-between">
      <div className="w-44">
        <img
          src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAS6l27Vlg_wxQ-yA9fRU5ACyEbvDusVWAvGSsm1FIsZ-I7pe9LWOTyLiZsiZnErgGXdsu47uK6pD6hEUP-KSSnGkP3XCE3mwQ21wKhpQXOyTYkX44jQUUpRDmdM8GLl8KfffPfJUTXk.svg"
          alt="Netflix Logo"
        />
      </div>
      {user && (
        <div className="flex gap-4">
          <div className="w-12 h-12 rounded-sm overflow-hidden">
            <img
              src={
                user?.photoURL ||
                "https://plus.unsplash.com/premium_photo-1688350808212-4e6908a03925?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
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
