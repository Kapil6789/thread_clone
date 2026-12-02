import { useAppState } from "../../../context/AppContext.jsx";
import Comments from "../../../components/Home/Post/Comments";
import EmptyState from "../../../components/common/EmptyState.jsx";

const Replies = () => {
  const { user } = useAppState();
  return (
    <>
      <div className="mx-auto flex w-[min(100%-2rem,50rem)] flex-col gap-2">
        {user ? (
          user.user ? (
            user.user.replies.length > 0 ? (
              user.user.replies.map((e) => {
                return <Comments key={e._id} e={e} postId={e.post} />;
              })
            ) : (
              <EmptyState icon="↩" title="No replies yet" description="Join a conversation and your replies will show up here." />
            )
          ) : null
        ) : null}
      </div>
    </>
  );
};

export default Replies;
