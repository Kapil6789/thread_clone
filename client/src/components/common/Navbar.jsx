import { GoHome } from "react-icons/go";
import { IoIosSearch } from "react-icons/io";
import { TbEdit } from "react-icons/tb";
import { CiHeart } from "react-icons/ci";
import { RxAvatar } from "react-icons/rx";
import { FiArrowLeft } from "react-icons/fi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppState } from "../../context/AppContext.jsx";
import { addPostModal } from "../../context/AppContext.jsx";

const Navbar = () => {
  const { myInfo } = useAppState();


  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const showArrow = location.pathname.includes("/post/");
  const isProfile = location.pathname.startsWith("/profile/");
  const itemClass = (active) => `grid h-11 w-11 place-items-center rounded-2xl transition ${active ? "bg-gradient-to-br from-violet-100 to-violet-100 text-violet-800 shadow-sm dark:from-violet-500/20 dark:to-violet-500/10 dark:text-violet-200" : "text-gray-500 hover:bg-violet-50 hover:text-violet-700 dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-violet-200"}`;

  const handleAddPost = () => {
    dispatch(addPostModal(true));
  };

  const handleNavigate = () => {
    navigate(-1);
  };

  return (
    <>
      <nav aria-label="Main navigation" className="flex w-full items-center justify-around gap-1 md:w-auto md:justify-center md:gap-3">
        {showArrow ? (
          <button type="button" aria-label="Go back" onClick={handleNavigate} className="grid h-11 w-11 place-items-center rounded-2xl text-gray-500 transition hover:bg-violet-100 hover:text-violet-700 dark:hover:bg-white/10 dark:hover:text-violet-200">
            <FiArrowLeft size={22} />
          </button>
        ) : null}
        <Link to="/" aria-label="Home" title="Home" aria-current={location.pathname === "/" ? "page" : undefined} className={itemClass(location.pathname === "/")}>
          <GoHome size={23} />
        </Link>
        <Link to="/search" aria-label="Search" title="Search" aria-current={location.pathname === "/search" ? "page" : undefined} className={itemClass(location.pathname === "/search")}>
          <IoIosSearch size={23} />
        </Link>
        <button type="button" aria-label="Create a post" title="Create a post" onClick={handleAddPost} className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 via-violet-600 to-violet-500 text-white shadow-md shadow-violet-500/20 transition hover:-translate-y-0.5 hover:shadow-lg">
          <TbEdit size={22} />
        </button>
        <Link to="/likes" aria-label="View liked posts" title="Liked posts" aria-current={location.pathname === "/likes" ? "page" : undefined} className={itemClass(location.pathname === "/likes")}>
          <CiHeart size={24} />
        </Link>
        <Link to={`/profile/threads/${myInfo?._id}`} aria-label="Profile" title="Profile" aria-current={isProfile ? "page" : undefined} className={itemClass(isProfile)}>
          <RxAvatar size={23} />
        </Link>
      </nav>
    </>
  );
};

export default Navbar;
