import { IoMdSearch } from "react-icons/io";
import Logo from "../../assets/hero/logo.png";
import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import DarkMode from "./DarkMode";

const Menu = [
  {
    id: 1,
    name: "Home",
    link: "/#",
  },
  {
    id: 2,
    name: "Top Rated",
    link: "/#services",
  },
  {
    id: 3,
    name: "Kids Wear",
    link: "/#",
  },
  {
    id: 4,
    name: "Mens Wear",
    link: "/#",
  },
  {
    id: 5,
    name: "Electronics",
    link: "/#",
  },
];

const DropdownLinks = [
  {
    id: 1,
    name: "Trending Products",
    link: "/#",
  },
  {
    id: 2,
    name: "Best Selling",
    link: "/#",
  },
  {
    id: 3,
    name: "Top Rated",
    link: "/#",
  },
];
const Navbar = () => {
  return (
    <div className="shadow-md bg-white dark:bg-gray-900 dark:text-white duration-300 relative z-40">
      <div className="bg-primary py-2 mx-2">
        {/* Upper Navbar  */}
        <div className="container flex justify-between items-center ">
          <div>
            <a href="#" className="font-bold text-2xl sm:text-3xl flex gap-2">
              <img src={Logo} className="w-10" alt="Logo" />
              KeatShop
            </a>
          </div>
          <div data-aos="zoom-in" className="flex justify-center ">
            <ul className="sm:flex hidden items-center gap-4">
              {Menu.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.link}
                    className="inline-block px-4 hover:text-purple-600"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
              {/* Simple Dropdown  */}
              <li className="group relative cursor-pointer ">
                <a href="#" className="flex items-center gap-[2px] py-2 hover:text-purple-600">
                  Trending Products
                  <span>
                    <FaCaretDown className="transition-all duration-200 group-hover:rotate-180" />
                  </span>
                </a>
                <div className="absolute z-[9999]  hidden group-hover:block rounded-md bg-white shadow-md text-black  p-2">
                  <ul>
                    {DropdownLinks.map((item) => (
                      <li key={item.id}>
                        <a
                          href={item.link}
                          className="inline-block w-full rounded-md p-2 hover:bg-purple-600/20"
                        >
                          {item.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ul>
          </div>

          {/* search bar and order button  */}
          <div className="flex justify-between items-center gap-4">
            <div className="group relative hidden sm:block">
              <input
                type="text "
                placeholder="Search "
                className="w-[200px] sm:w-[200px] group-hover:w-[200px] duration-400 transition-all rounded-full border border-gray-200 px-2 py-1 focus:outline-none focus:border-primary dark:border-gray-500 dark:bg-gray-800"
              />
              <IoMdSearch className="text-gray-500 group-hover:text-primary absolute top-1/3 -translate-y-0.5 right-3" />
            </div>
            {/* Order button  */}
            <button className="bg-gradient-to-r from-purple-950/30 to-slate-700 transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group">
              <span className="group-hover:block hidden transition-all duration-200">
                Order
              </span>
              <FaCartShopping className="text-xl text-white drop-shadow-sm cursor-pointer" />
            </button>
            {/* Darkmode Switch  */}
            <div>
              <DarkMode />
            </div>
          </div>
        </div>
      </div>
      {/* Lower Navbar  */}
    </div>
  );
};

export default Navbar;
