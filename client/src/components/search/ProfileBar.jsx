import { Link } from "react-router-dom";

const ProfileBar = ({ e }) => {
  return (
    <Link to={`/profile/threads/${e.id}`} className="mx-auto flex w-[min(100%-2rem,44rem)] items-center justify-between rounded-2xl border border-gray-200 p-4 text-inherit no-underline transition hover:bg-gray-50 dark:border-white/10 dark:hover:bg-white/5">
      <span className="flex min-w-0 items-center gap-3"><img src={e?.profilePic || "/image.png"} alt="" className="h-12 w-12 shrink-0 rounded-full object-cover" /><span className="min-w-0"><span className="block truncate font-semibold">{e?.username}</span><span className="mt-0.5 block truncate text-sm text-gray-500">{e?.bio || ""}</span><span className="mt-1 block text-xs text-gray-500">{e?.followers?.length || 0} followers</span></span></span>
      <span className="ml-3 rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold dark:border-white/20">View</span>
    </Link>
  );
};
export default ProfileBar;
