import { FaInstagram } from "react-icons/fa";
import { Link, Outlet, useParams } from "react-router-dom";
import { useAppDispatch, useAppState } from "../../../context/AppContext.jsx";
import { useFollowUserMutation,useUserDetailsQuery } from "../../../api.js";
import { editProfileModal } from "../../../context/AppContext.jsx";
import { useEffect, useState } from "react";
import EditProfile from "../../../components/modals/EditProfile";
import { Bounce, toast } from "react-toastify";
import { Helmet } from "react-helmet-async";

const ProfileLayout = () => {
  const dispatch = useAppDispatch();
  const params = useParams();

  const { data } = useUserDetailsQuery(params?.id);
  const [followUser, followUserData] = useFollowUserMutation();

  const { darkMode, myInfo } = useAppState();

  const [myAccount, setMyAccount] = useState();
  const [isFollowing, setIsFollowing] = useState();


  const checkIsFollowing = () => {
    if (data && myInfo) {
      const isTrue = data.user.followers.filter((e) => e.id === myInfo.id);
      if (isTrue.length > 0) {
        setIsFollowing(true);
        return;
      }
      setIsFollowing(false);
    }
  };

  const checkIsMyAccount = () => {
    if (data && myInfo) {
      const isTrue = data.user._id === myInfo.id;
      setMyAccount(isTrue);
    }
  };

  const handleFollow = async () => {
    if (data) {
      await followUser(data.user.id);
    }
  };

  const handleOpenEditModal = () => {
    dispatch(editProfileModal(true));
  };

  useEffect(() => {
    if (followUserData.isSuccess) {
      toast.success(followUserData.data?.msg || "Follow updated", {
        position: "top-center",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
        transition: Bounce,
      });
    }
    if (followUserData.isError) {
      toast.error(followUserData.error?.data?.msg || followUserData.error?.message || "Follow request failed", {
        position: "top-center",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "colored",
        transition: Bounce,
      });
    }
  }, [followUserData.isSuccess, followUserData.isError]);

  useEffect(() => {
    checkIsFollowing();
    checkIsMyAccount();
  }, [data]);

  return (
    <>
    
      <section className="mx-auto my-5 w-[min(100%-2rem,50rem)] rounded-3xl border border-gray-200 p-5 dark:border-white/10">
        <div className="flex items-start justify-between gap-5"><div className="min-w-0"><h1 className="text-2xl font-bold">{data?.user?.username || ""}</h1><p className="mt-1 text-sm text-gray-500">{data?.user?.email || ""}</p><p className="mt-3 text-sm">{data?.user?.bio || ""}</p><span className="mt-4 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600 dark:bg-white/10 dark:text-gray-300">threads.net</span></div><img src={data?.user?.profilePic || "/image.png"} alt={data?.user?.username || "Profile"} className="h-16 w-16 rounded-full object-cover sm:h-20 sm:w-20" /></div>
        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500"><span>{data?.user?.followers?.length || 0} followers</span><FaInstagram /></div>
      </section>
      <button className="mx-auto block w-[min(100%-2rem,50rem)] rounded-full border border-gray-300 px-5 py-3 text-sm font-semibold hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/5" onClick={myAccount ? handleOpenEditModal : handleFollow}>{myAccount ? "Edit profile" : isFollowing ? "Unfollow" : "Follow"}</button>
      <nav className="mx-auto my-5 flex w-[min(100%-2rem,50rem)] justify-around border-b border-gray-200 pb-3 text-sm font-semibold dark:border-white/10 sm:text-base">
        <Link
          to={`/profile/threads/${data?.user.id}`}
          className="text-inherit no-underline hover:text-gray-500"
        >
          Threads
        </Link>
        <Link
          to={`/profile/replies/${data?.user.id}`}
          className="text-inherit no-underline hover:text-gray-500"
        >
          Replies
        </Link>
        <Link
          to={`/profile/reposts/${data?.user.id}`}
          className="text-inherit no-underline hover:text-gray-500"
        >
          Reposts
        </Link>
      </nav>
      <Outlet />
      <EditProfile />
    </>
  );
};

export default ProfileLayout;
