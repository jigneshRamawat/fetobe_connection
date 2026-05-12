import React from "react";
import {Link, Links} from "react-router-dom"
const Navbar = () => {
  return (
    <div className="z-20 fixed  w-full h-[10vh] border-b border-gray-300 bg-white">
      <div className="flex h-full pl-15 pr-15  w-full justify-between items-center">
        <div className="main relative">
            <i  className=" absolute top-1 cursor-pointer right-5 text-2xl ri-search-line"></i>
          <input
            className="border w-80 pl-3 rounded-4xl h-10"
            type="text"
            placeholder="Search... "
          />
        </div>

       <Link to="/">  <h1 className="font-extrabold text-4xl cursor-pointer text-gray-900">
          CRUD
        </h1></Link>
        <div className="flex gap-5 text-3xl font-light text-gray-700">

          <Link to="/edit">
            <h1 className="text-pink-500">
              <i className="ri-file-edit-line"></i>
            </h1>
          </Link>
          <Link to="/">
            <h1 className="text-3xl text-green-500">
              <i class="ri-home-4-line"></i>
            </h1>
          </Link>
            
        </div>
      </div>
    </div>
  );
};

export default Navbar;
