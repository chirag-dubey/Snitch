
import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Nav = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <nav className="relative z-[100] w-full bg-[#F7F4EE] border-b border-[#E5DED3] px-6 md:px-12 py-4">

      <div className="max-w-[1440px] mx-auto flex items-center justify-between">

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
            className="w-[42px] h-[42px] flex items-center justify-center rounded-md bg-[#EFE9DF] border border-[#DED5C8] text-[#30271F] hover:bg-[#E5DACC] transition-all"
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
