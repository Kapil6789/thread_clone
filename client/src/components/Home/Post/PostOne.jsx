import { Link } from "react-router-dom";

const PostOne = ({ e }) => {

  // derive safe fields
  const adminId = e?.admin?.id ?? e?.admin?._id ?? e?.adminId ?? "";
  const profileLink = adminId ? `/profile/threads/${adminId}` : "#";
  const adminUsername = e?.admin?.username ?? e?.admin?.userName ?? ""; // fixed fallback
  const adminProfilePic = e?.admin?.profilePic ?? "";

  const comments = Array.isArray(e?.comments) ? e.comments : [];
  const firstAuthor = comments[0]?.author ?? comments[0]?.admin ?? null;
  const secondAuthor = comments[1]?.author ?? comments[1]?.admin ?? null;

  return (
    <>
      <div className="flex min-h-28 w-12 shrink-0 flex-col items-center">
        <Link to={profileLink} aria-label={`View ${adminUsername || "user"} profile`} className="relative block rounded-full bg-gradient-to-br from-violet-500 via-violet-500 to-violet-400 p-[2px] shadow-md shadow-violet-500/15">
          <img alt={adminUsername} src={adminProfilePic || "/image.png"} className="h-10 w-10 rounded-full border-2 border-white object-cover dark:border-[#17131d]" />
          <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full border-2 border-white bg-gradient-to-br from-violet-600 to-violet-500 text-[11px] font-bold text-white dark:border-[#17131d]">+</span>
        </Link>
        <span className="my-2 min-h-6 flex-1 border-l-2 border-dashed border-violet-200 dark:border-violet-500/30" />
          {comments.length > 0 ? (
            <div className="flex -space-x-2" aria-label={`${comments.length} comments`}>
              <img src={firstAuthor?.profilePic || "/image.png"} alt="" className="h-6 w-6 rounded-full border-2 border-white object-cover dark:border-[#121212]" />
              {comments.length > 1 && <img src={secondAuthor?.profilePic || "/image.png"} alt="" className="h-6 w-6 rounded-full border-2 border-white object-cover dark:border-[#121212]" />}
            </div>
          ) : (
            ""
          )}
      </div>
    </>
  );
};

export default PostOne;
