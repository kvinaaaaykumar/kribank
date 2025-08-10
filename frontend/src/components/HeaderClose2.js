import React, { useContext, useState } from "react";
import Logo from "./Logo";
import { GrSearch } from "react-icons/gr";
import { FaRegCircleUser } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import SummaryApi from "../common";
import { toast } from "react-toastify";
import { setUserDetails } from "../store/userSlice";
import ROLE from "../common/role";
import Context from "../context";
import { IoClose } from "react-icons/io5";
import { useUser } from "@clerk/clerk-react";

const HeaderClose2 = () => {
  const user2 = useSelector((state) => state?.user?.user);
  const dispatch = useDispatch();
  const [menuDisplay, setMenuDisplay] = useState(true);
  const context = useContext(Context);
  const navigate = useNavigate();
  const searchInput = useLocation();
  const URLSearch = new URLSearchParams(searchInput?.search);
  const searchQuery = URLSearch.getAll("q");
  const [search, setSearch] = useState(searchQuery);

  const { user } = useUser();

  if (!user) return <div>Loading...</div>;

  const handleLogout = async () => {
    const fetchData = await fetch(SummaryApi.logout_user.url, {
      method: SummaryApi.logout_user.method,
      credentials: "include",
    });

    const data = await fetchData.json();

    if (data.success) {
      toast.success(data.message);
      dispatch(setUserDetails(null));
      navigate("/");
    }

    if (data.error) {
      toast.error(data.message);
    }
  };

  const handleSearch = (e) => {
    const { value } = e.target;
    setSearch(value);

    if (value) {
      navigate(`/search?q=${value}`);
    } else {
      navigate("/search");
    }
  };

  return (
    <header className="h-16 shadow-md bg-gradient-to-r bg-white fixed w-full z-40">
      <div className="h-full container mx-auto flex items-center px-4 justify-between">
        <div className="flex items-center gap-3">
          <p className=" text-lg font-semibold">
            Hi, Welcome Back {user.firstName}!
          </p>
        </div>

        <div className="flex items-center gap-7">
          <div>
            <div>
              <Link
                to={""}
                className="px-3 py-1 rounded-full text-white bg-green-500 hover:bg-green-600"
              >
                Excutive Panel
              </Link>
            </div>
          </div>

          <Link to={"/excutive"} className="text-2xl text-black lg:hidden">
            <IoClose />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default HeaderClose2;
