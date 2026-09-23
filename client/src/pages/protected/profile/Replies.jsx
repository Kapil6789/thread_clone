import { useAppState } from "../../../context/AppContext.jsx";
import Comments from "../../../components/Home/Post/Comments";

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
              <p className="py-12 text-center text-sm text-gray-500">No replies yet</p>
            )
          ) : null
        ) : null}
      </div>
    </>
  );
};

export default Replies;
