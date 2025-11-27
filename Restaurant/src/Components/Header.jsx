import React, { useContext, useState } from "react";
import logo from "../img/logo.webp";
import { MdOutlineFastfood } from "react-icons/md";
import About from "./About";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import Grocery from "./Grocery";
import useContextvalue from "../utils/useContextvalue";
import { useSelector } from "react-redux";
const Header = () => {
  const OnlineStatus = useOnlineStatus();
  const { Name } = useContext(useContextvalue);
  const cartItems = useSelector((useCreateStore) => useCreateStore.cart.items);
  console.log(cartItems);

  const [loginORlogout, setLoginORLogout] = useState("Login");
  return (
    <div className=" flex flex-row justify-between bg-green-200">
      <div>
        <img className="w-[130px] pl-5" src={logo} alt="logo-icon" />
      </div>
      <div className="my-auto pr-18">
        <ul className="flex flex-row gap-12 text-lg  font-serif">
          <li>OnlineStatus : {OnlineStatus ? "✅" : "🔴"}</li>
          <li>
            <Link
              to="/"
              className="cursor-pointer hover:text-red-600 hover:underline duration-300"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="cursor-pointer hover:text-red-600 hover:underline duration-300"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="cursor-pointer hover:text-red-600 hover:underline duration-300"
            >
              Contact
            </Link>
          </li>
          <li>
            <Link
              to="/grocery"
              className="cursor-pointer hover:text-red-600 hover:underline duration-300"
            >
              Grocery
            </Link>
          </li>
          <Link to="/cart">
            <li className="cursor-pointer hover:text-red-600 hover:underline duration-300 text-xl flex flex-row gap-2">
              <MdOutlineFastfood className="text-3xl" />
              <span className="text-lg font-sans font-semibold text-amber-900">
                ({cartItems.length} items )
              </span>
            </li>
          </Link>
          <li>
            <button
              className="cursor-pointer hover:text-red-600 hover:underline duration-300"
              onClick={() => {
                loginORlogout === "Login"
                  ? setLoginORLogout("LogOut")
                  : setLoginORLogout("Login");
              }}
            >
              {loginORlogout}
            </button>
          </li>
          <li className="cursor-pointer hover:text-red-600 hover:underline duration-300 text-md font-bold font-sans ">
            {Name}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
