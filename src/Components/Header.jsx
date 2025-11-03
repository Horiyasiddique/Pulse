import { FaSquareInstagram } from "react-icons/fa6";
import { IoLogoFacebook } from "react-icons/io";
import { FaTwitterSquare } from "react-icons/fa";
import ThemeToggleButton from "./ThemeToggleButton"
import { Link } from "react-router-dom";
import Navigator from "./Navigator";

const Header = () => {
  return (
    <header className="max-w-screen py-5 px-10 flex flex-col fixed top-0 left-0 right-0 bg-opacity-70 backdrop-blur-md z-50">
      <div className="flex justify-between items-center pb-2 border-b border-slate-400/30">
        <div className="flex justify-center items-center gap-4 text-2xl text-slate-500">
          <FaSquareInstagram className="hover:text-pink-500 transition-colors duration-300 cursor-pointer" />
          <IoLogoFacebook className="hover:text-blue-600 transition-colors duration-300 cursor-pointer" />
          <FaTwitterSquare className="hover:text-sky-500 transition-colors duration-300 cursor-pointer" />
        </div>

        <p className="text-sm text-slate-500 italic tracking-wide hover:text-indigo-500 transition-colors duration-300">
          Where Every Voice Finds Its Echo.
        </p>
        <ThemeToggleButton />
      </div>

      <div className="flex justify-between items-center pt-3">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text hover:scale-105 transition-transform duration-300">
          Blogora
        </h1>
        <nav className="flex justify-center items-center gap-8 text-lg font-medium">
          <Link
            to="/"
            className="relative group transition-colors duration-300"
          >
            Home
            <span className="absolute left-0 bottom-[-2px] w-0 h-[2px] bg-indigo-500 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link
            to="/about"
            className="relative group transition-colors duration-300"
          >
            About Us
            <span className="absolute left-0 bottom-[-2px] w-0 h-[2px] bg-indigo-500 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link
            to="/blogs"
            className="relative group transition-colors duration-300"
          >
            Blogs
            <span className="absolute left-0 bottom-[-2px] w-0 h-[2px] bg-indigo-500 group-hover:w-full transition-all duration-300"></span>
          </Link>
        </nav>
        <Navigator text={"Signup"} path={"/signup"} />
      </div>
    </header>
  );
};

export default Header;
