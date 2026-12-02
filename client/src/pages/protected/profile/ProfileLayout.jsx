import { FaInstagram } from "react-icons/fa";
import { Link, Outlet, useLocation, useParams } from "react-router-dom";
import { useAppDispatch, useAppState } from "../../../context/AppContext.jsx";
import { useFollowUserMutation,useUserDetailsQuery } from "../../../api.js";
import { editProfileModal } from "../../../context/AppContext.jsx";
import { useEffect } from "react";
import EditProfile from "../../../components/modals/EditProfile";
import { Bounce, toast } from "react-toastify";
import Loading from "../../../components/common/Loading.jsx";
import EmptyState from "../../../components/common/EmptyState.jsx";

const ProfileLayout = () => {
  const dispatch = useAppDispatch();
  const params = useParams();
  const location = useLocation();

  const { data, isLoading, isError, error } = useUserDetailsQuery(params?.id);
  const [followUser, followUserData] = useFollowUserMutation();

  const { myInfo } = useAppState();

  const profileUser = data?.user;
  const myId = myInfo?.id ?? myInfo?._id;
  const profileId = profileUser?.id ?? profileUser?._id ?? params?.id;
  const isFollowing = Array.isArray(profileUser?.followers) && profileUser.followers.some((entry) => {
    const followerId = entry?.follower?.id ?? entry?.followerId ?? entry?.id ?? entry?._id;
    return myId != null && followerId != null && String(followerId) === String(myId);
  });
  const myAccount = myId != null && profileUser?.id != null && String(profileUser.id) === String(myId);

  const handleFollow = async () => {
    if (profileId) {
      await followUser(profileId);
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

  if (isLoading) return <Loading />;
  if (isError || !profileUser) {
    return <EmptyState eyebrow="Profile" icon="!" title="Profile unavailable" description={error?.data?.msg || "We couldn't load this profile. Please try again."} />;
  }

  return (
    <>
    
      <section className="mx-auto my-6 w-[min(100%-2rem,50rem)] overflow-hidden rounded-[2rem] border border-violet-100/80 bg-white/90 shadow-xl shadow-violet-950/5 dark:border-white/10 dark:bg-[#17131d]/90">
        <div aria-hidden="true" className="h-28 bg-gradient-to-r from-violet-700 via-violet-600 to-violet-500 sm:h-36" />
        <div className="px-5 pb-6 sm:px-7">
          <div className="-mt-12 flex items-end justify-between gap-3 sm:-mt-14">
            <span className="rounded-full bg-white p-1.5 shadow-lg dark:bg-[#17131d]"><img src={profileUser.profilePic || "/image.png"} alt={profileUser.username || "Profile"} className="h-20 w-20 rounded-full object-cover sm:h-24 sm:w-24" /></span>
            <button className="rounded-full bg-gradient-to-r from-violet-600 via-violet-600 to-violet-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-50" onClick={myAccount ? handleOpenEditModal : handleFollow} disabled={followUserData.isLoading}>{myAccount ? "Edit profile" : followUserData.isLoading ? "Updating..." : isFollowing ? "Following" : "Follow"}</button>
          </div>
          <div className="mt-4">
            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">{profileUser.username || ""}</h1>
            <p className="mt-1 text-sm text-violet-600 dark:text-violet-300">{profileUser.email || ""}</p>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">{profileUser.bio || "Sharing thoughts and connecting with the community."}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400"><span className="rounded-full bg-violet-50 px-3 py-1.5 text-violet-700 dark:bg-violet-500/10 dark:text-violet-200">{profileUser.followers?.length || 0} followers</span><span className="rounded-full bg-violet-50 px-3 py-1.5 text-violet-700 dark:bg-violet-500/10 dark:text-violet-200"><FaInstagram className="inline -mt-0.5" /> <span className="ml-1">On Thread</span></span></div>
          </div>
        </div>
      </section>
      <nav aria-label="Profile sections" className="mx-auto my-5 flex w-[min(100%-2rem,50rem)] justify-around rounded-2xl border border-violet-100/80 bg-white/75 p-1.5 text-sm font-bold shadow-sm dark:border-white/10 dark:bg-[#17131d]/75 sm:text-base">
        {[
          ["Threads", `/profile/threads/${profileId}`],
          ["Replies", `/profile/replies/${profileId}`],
          ["Reposts", `/profile/reposts/${profileId}`],
        ].map(([label, path]) => {
          const active = location.pathname === path;
          return <Link key={label} to={path} aria-current={active ? "page" : undefined} className={`rounded-xl px-4 py-2.5 text-inherit no-underline transition ${active ? "bg-gradient-to-r from-violet-600 to-violet-600 text-white shadow-md shadow-violet-500/20" : "hover:bg-violet-50 dark:hover:bg-white/5"}`}>{label}</Link>;
        })}
      </nav>
      <Outlet />
      <EditProfile />
    </>
  );
};

export default ProfileLayout;
