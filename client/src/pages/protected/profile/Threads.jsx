import Post from "../../../components/Home/Post";
import { useAppState } from "../../../context/AppContext.jsx";

const Threads = () => {
  const { user } = useAppState();
  return (
    <>
      {user ? (
        user.user ? (
          user.user.threads.length > 0 ? (
            <div className="mx-auto mb-24 flex w-[min(100%-2rem,50rem)] flex-col gap-4">
              {user.user.threads.map((e) => {
                return <Post key={e._id} e={e} />;
              })}
            </div>
          ) : (
            <p className="py-12 text-center text-sm text-gray-500">No threads yet</p>
          )
        ) : (
          ""
        )
      ) : (
        ""
      )}
    </>
  );
};

export default Threads;
