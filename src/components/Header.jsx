import React, { use, useContext, useState } from "react";
import { Link, NavLink } from "react-router";
import Button from "./ui/Button";
import { userContext } from "../App";

function Header() {
  let [link, setLink] = useState([
    {
      path: "/",
      name: "Home",
    },
    {
      path: "/product",
      name: "Product",
    },
    {
      path: "/contact",
      name: "Contact Us",
    },
    {
      path: "/about",
      name: "About Us",
    },
  ]);

  let { user ,setUser} = useContext(userContext);
  return (
    <div className="flex w-full h-20 bg-white  justify-between px-10 items-center py-5 border-b ">
      <NavLink className="text-2xl font-bold" to={"/"}>
        SHOPIFY
      </NavLink>
      <div className="flex gap-5 text-lg">
        {link.map((item, idx) => (
          <NavLink key={idx} to={item.path}>
            {item.name}
          </NavLink>
        ))}
      </div>
      <div className="flex gap-2">
        {user ? (
          <Button text={"Dashbord"} variant={"secondary"} />
        ) : (
          <>
            <Link to={"/login"}>
              <Button text={"Login"} variant={"primary"} />
            </Link>
            <Button text={"Sign Up"} variant={"secondary"} />
          </>
        )}
      </div>
    </div>
  );
}

export default Header;
