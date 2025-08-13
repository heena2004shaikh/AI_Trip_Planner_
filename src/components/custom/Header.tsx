import React from "react";
import Button from "../ui/Button1";

const Header = () => {
  return (
    <div className="p-3 shadow-sm flex justify-between items-center px-5 ">
      <img src="/logoipsum-298.svg" alt="Logo" />
      <div className="">
        
        <Button text="Sign In" onClick={() => console.log("clicked")}  />
      </div>
    </div>
  );
};

export default Header;
