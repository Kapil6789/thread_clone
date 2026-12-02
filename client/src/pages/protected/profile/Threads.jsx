import Post from "../../../components/Home/Post";
import { useAppState } from "../../../context/AppContext.jsx";
import EmptyState from "../../../components/common/EmptyState.jsx";

const Threads = () => {
  const { user } = useAppState();
  const threads = Array.isArray(user?.user?.threads) ? user.user.threads : [];
  return (
    threads.length > 0 ? (
      <div className="mx-auto mb-24 flex w-[min(100%-2rem,50rem)] flex-col gap-4">
        {threads.map((post) => <Post key={post.id ?? post._id} e={post} />)}
      </div>
    ) : (
      <EmptyState title="No threads yet" description="When you share a thread, it will appear here." />
    )
  );
};

export default Threads;
