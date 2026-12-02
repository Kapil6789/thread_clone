import Post from "../../../components/Home/Post";
import { useAppState } from "../../../context/AppContext.jsx";
import EmptyState from "../../../components/common/EmptyState.jsx";

const Repost = () => {
  const { user } = useAppState();
  const reposts = Array.isArray(user?.user?.reposts) ? user.user.reposts : [];
  const posts = reposts.map((repost) => repost?.post).filter(Boolean);
  return (
    posts.length > 0 ? (
      <div className="mx-auto mb-24 flex w-[min(100%-2rem,50rem)] flex-col gap-4">
        {posts.map((post) => <Post key={post.id ?? post._id} e={post} />)}
      </div>
    ) : (
      <EmptyState icon="↻" title="No reposts yet" description="Repost a thread to share it with your community." />
    )
  );
};

export default Repost;
