import { useState } from "react";
import { PiCaretDownLight } from "react-icons/pi";
import { IoIosSearch } from "react-icons/io";
import { CiDiscount1 } from "react-icons/ci";
import { MdAssignmentInd } from "react-icons/md";
import { BiHelpCircle } from "react-icons/bi";
import { FaShoppingCart } from "react-icons/fa";

export function Header() {
  const [toggle, setToggle] = useState(false);

  const showSideMenu = () => {
    setToggle(true);
  };

  function hideSideMenu() {
    setToggle(false);
  }

  const links = [
    {
      icon: <IoIosSearch />,
      name: "Search",
    },
    {
      icon: <CiDiscount1 />,
      name: "Offers",
      sup: "New",
    },
    {
      icon: <BiHelpCircle />,
      name: "Helps",
    },
    {
      icon: <MdAssignmentInd />,
      name: "Sign In",
    },
    {
      icon: <FaShoppingCart />,
      name: "Cart",
    },
  ];

  return (
    <>
      <div
        className="black-overlay w-full h-full fixed duration-500 top-0 left-0 "
        onClick={hideSideMenu}
        style={{
          opacity: toggle ? 1 : 0,
          visibility: toggle ? "visible" : "hidden",
        }}
      >
        <div
          className="w-[500px] h-full bg-white absolute"
          onClick={(e) => {
            e.stopPropagation();
          }}
          style={{
            left: toggle ? "0%" : "-100%",
          }}
        ></div>
      </div>
      <header className="p-[15px] shadow-xl">
        <div className="max-w-[1200px] mx-auto flex items-center">
          <div className="w-[100px]">
            <img src="images/logo.png" className="w-full" alt="" />
          </div>
          <div className="">
            <span className="font-bold border-b-[3px]">Ratanada</span>
            jodhpur, Rajasthan, India{" "}
            <PiCaretDownLight
              fontsize={25}
              className="inline text-[0.9rem] text-[#fc8019] font-bold cursor-pointer"
              onClick={showSideMenu}
            />
          </div>
          <nav className="flex list-none gap-10 ml-auto text-[18px] font-semiblod">
            {links.map((links, index) => {
              return (
                <li
                  key={index}
                  className="flex items-center gap-2 hover:text-[#fc8019]"
                >
                  {links.icon}
                  {links.name}
                  <sup>{links.sup}</sup>
                </li>
              );
            })}
          </nav>
        </div>
      </header>
    </>
  );
}
