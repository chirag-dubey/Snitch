
import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Nav = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <nav className="sticky top-3 z-[100] mx-4 md:mx-8 mt-3 mb-3 h-[76px] rounded-xl bg-[#EAE3D9] border border-[#D9CFC2] shadow-[0_4px_14px_rgba(48,39,31,0.08)] px-5 sm:px-8 md:px-12 flex items-center transition-all duration-300">

      <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex flex-col">
          <span className="text-2xl font-bold tracking-[0.25em] text-[#30271F]">
            SNITCH
          </span>

          <span className="text-[9px] tracking-[0.3em] text-[#987447]">
            STYLE THAT SPEAKS
          </span>
        </Link>

        {/* User and Cart */}
        <div className="flex items-center gap-4">

          <span className="text-sm font-medium text-[#514538]">
            {user?.fullname || ""}
          </span>

          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="w-[42px] h-[42px] flex items-center justify-center rounded-md bg-[#F3EDE4] border border-[#D9CFC2] text-[#30271F] hover:bg-[#DED3C4] transition-colors duration-300"
          >
            <span className="material-symbols-outlined text-[22px]">
              shopping_bag
            </span>
          </Link>

        </div>

      </div>
    </nav>
  );
};

export default Nav;
