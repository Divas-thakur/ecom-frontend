
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { TiHome } from "react-icons/ti";
import { FaCartPlus } from "react-icons/fa";
import UserContext from "../context1/UserContext";

const Navbar = () => {
  let ctx=useContext(UserContext)
  console.log(ctx);
  // {cartitem,setcartutem,getdata}
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 shadow-lg px-6 py-3">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

      
        <h1 className="text-white font-bold text-2xl tracking-wide text-center sm:text-left">
          Prabhav
        </h1>

      
        <ul className="
          flex flex-wrap gap-5 sm:gap-8 
          text-white font-medium text-lg 
          justify-center sm:justify-end
        ">
          <li className="hover:text-yellow-300">
            <Link to="/">Login</Link>
          </li>

          <li className="hover:text-yellow-300">
            <Link to="/signup">Signup</Link>
          </li>

          <li className="hover:text-yellow-300 flex items-center gap-1">
            <TiHome />
            <Link to="/home">Home</Link>
          </li>

          <li className="hover:text-yellow-300">
            <Link to="/about">About</Link>
          </li>

          <li className="hover:text-yellow-300">
            <Link to="/contact">Contact</Link>
          </li>

          <li className="hover:text-yellow-300 flex items-center gap-1 relative">
            <FaCartPlus />
            <Link to="/cart">Cart</Link>

          
            <span
              className="
                absolute -right-3 -top-2 
                bg-yellow-300 text-black text-xs 
                font-bold rounded-full px-2 py-[1px]
              "
            >
              {ctx.cartItem.length}
            </span>
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;




