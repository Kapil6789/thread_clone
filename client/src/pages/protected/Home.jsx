import Input from "../../components/Home/Input";
import Post from "../../components/Home/Post";
import Loading from "../../components/common/Loading";
import { useAllPostQuery } from "../../api.js";
import { useEffect, useState } from "react";
import { useAppState } from "../../context/AppContext.jsx";

const Home = () => {
  const [page, setPage] = useState(1);
  const [showMore, setShowMore] = useState(true);
  const { data, isLoading } = useAllPostQuery(page);
  const { allPosts, myInfo, darkMode } = useAppState();

  const handleClick = () => {
    setPage((pre) => pre + 1);
  };

  useEffect(() => {
    if (data) {
      if ((data.posts?.length || 0) < 3) {
        setShowMore(false);
      }
    }
  }, [data]);

  return (
    <main className={`mx-auto min-h-[calc(100vh-4rem)] w-full max-w-3xl pb-24 ${darkMode ? "text-gray-100" : "text-gray-900"}`}>
      <header className="border-b border-gray-200 px-4 pb-4 pt-7 dark:border-white/10 sm:px-6">
        <div className="flex items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">Your community</p><h1 className="mt-1 text-3xl font-bold tracking-tight">Home</h1></div><img src={myInfo?.profilePic || "/image.png"} alt="" className="h-10 w-10 rounded-full border border-gray-200 object-cover dark:border-white/10" /></div>
        <div className="mt-6 flex gap-6 border-b border-gray-100 text-sm font-semibold dark:border-white/10"><span className="border-b-2 border-black pb-3 dark:border-white">For you</span><span className="pb-3 text-gray-400">Following</span></div>
      </header>
      <Input />
      <div className="mx-auto mb-10 flex w-full flex-col">
        {allPosts ? (
          allPosts.length > 0 ? (
            allPosts.map((e) => {
              return <Post key={e._id} e={e} />;
            })
          ) : (
            <div className="mx-4 my-8 rounded-3xl border border-dashed border-gray-300 px-6 py-12 text-center dark:border-white/20"><span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-50 text-2xl text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">✳</span><h2 className="mt-4 text-lg font-semibold">Your feed starts here</h2><p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">Share a thought or follow people to bring fresh conversations into your home feed.</p></div>
          )
        ) : isLoading ? (
          <Loading />
        ) : null}
      </div>
      {showMore && allPosts?.length > 0 ? (
        <button disabled={isLoading} className="mx-auto my-5 block rounded-full border border-gray-200 px-6 py-3 text-sm font-semibold transition hover:bg-gray-100 disabled:opacity-50 dark:border-white/15 dark:hover:bg-white/10" onClick={handleClick}>{isLoading ? "Loading..." : "Load more"}</button>
      ) : (
        allPosts?.length > 0 && (
          <p className="mb-20 text-center text-sm text-gray-500">You’ve reached the end</p>
        )
      )}
    </main>
  );
};

export default Home;
