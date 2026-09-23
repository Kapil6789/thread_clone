import { GoHome } from "react-icons/go";
import { IoIosSearch } from "react-icons/io";
import { TbEdit } from "react-icons/tb";
import { CiHeart } from "react-icons/ci";
import { RxAvatar } from "react-icons/rx";
import { FiArrowLeft } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppState } from "../../context/AppContext.jsx";
import { addPostModal } from "../../context/AppContext.jsx";
import { useLocation } from "react-router-dom";

const Navbar = () => {
  const { darkMode, myInfo } = useAppState();


  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const location = useLocation();
  const showArrow = location.pathname.includes("/post/");

  const handleAddPost = () => {
    dispatch(addPostModal(true));
  };

  const handleNavigate = () => {
    navigate(-1);
  };

  return (
    <>
      <nav className="flex w-full items-center justify-around">
        {showArrow ? (
          <FiArrowLeft
            size={26}
            className="cursor-pointer"
            onClick={handleNavigate}
            color={darkMode ? "white" : "black"}
          />
        ) : null}
        <Link to={"/"} className="text-inherit no-underline">
          <GoHome size={26} color={darkMode ? "white" : "black"} />
        </Link>
        <Link to={"/search"} className="text-inherit no-underline">
          <IoIosSearch
            size={26}
            color={darkMode ? "white" : "black"}
          />
        </Link>
        <TbEdit
          size={26}
          className="cursor-pointer"
          color={darkMode ? "white" : "black"}
          onClick={handleAddPost}
        />
        <Link to="/likes" aria-label="View liked posts" title="Liked posts" className="rounded-full p-1 text-inherit transition hover:bg-gray-100 dark:hover:bg-white/10">
          <CiHeart size={26} color={darkMode ? "white" : "black"} />
        </Link>
        <Link to={`/profile/threads/${myInfo?._id}`} className="text-inherit no-underline">
          <RxAvatar
            size={26}
            color={darkMode ? "white" : "black"}
          />
        </Link>
      </nav>
    </>
  );
};

export default Navbar;
