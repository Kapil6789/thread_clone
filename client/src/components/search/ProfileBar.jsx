import { Link } from "react-router-dom";

const ProfileBar = ({ e }) => {
  return (
    <Link to={`/profile/threads/${e.id}`} className="group mx-auto flex w-[min(100%-2rem,44rem)] items-center justify-between rounded-3xl border border-violet-100/80 bg-white/85 p-4 text-inherit no-underline shadow-sm transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-950/5 dark:border-white/10 dark:bg-[#17131d]/80 dark:hover:border-violet-400/30">
      <span className="flex min-w-0 items-center gap-3"><span className="rounded-full bg-gradient-to-br from-violet-500 via-violet-500 to-violet-400 p-[2px]"><img src={e?.profilePic || "/image.png"} alt="" className="h-12 w-12 rounded-full border-2 border-white object-cover dark:border-[#17131d]" /></span><span className="min-w-0"><span className="block truncate font-bold tracking-tight text-slate-800 dark:text-white">{e?.username}</span><span className="mt-0.5 block truncate text-sm text-gray-500">{e?.bio || ""}</span><span className="mt-1 block text-xs font-medium text-violet-600 dark:text-violet-300">{e?.followers?.length || 0} followers</span></span></span>
      <span className="ml-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-violet-600 px-4 py-2 text-sm font-bold text-white shadow-sm shadow-violet-500/20 transition group-hover:gap-3">View <span aria-hidden="true">→</span></span>
    </Link>
  );
};
export default ProfileBar;
