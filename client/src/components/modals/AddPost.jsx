import { RxCross2 } from "react-icons/rx";
import { FaImages } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppState } from "../../context/AppContext.jsx";
import { addPostModal } from "../../context/AppContext.jsx";
import { useAddPostMutation } from "../../api.js";
import Loading from "../common/Loading";
import { Bounce, toast } from "react-toastify";

const AddPost = () => {
  const { openAddPostModal, myInfo } = useAppState();

  const [addNewPost, addNewPostData] = useAddPostMutation();


  const [text, setText] = useState();
  const [media, setMedia] = useState();

  const mediaRef = useRef();
  const dispatch = useAppDispatch();

  const handleClose = () => {
    dispatch(addPostModal(false));
  };

  const handleMediaRef = () => {
    mediaRef.current.click();
  };

  const handlePost = async () => {
    const data = new FormData();
    if (text) {
      data.append("text", text);
    }
    if (media) {
      data.append("media", media);
    }
    await addNewPost(data);
  };

  useEffect(() => {
    if (addNewPostData.isSuccess) {
      setText();
      setMedia();
      dispatch(addPostModal(false));
      toast.success(addNewPostData.data?.msg || "Post created", {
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
    if (addNewPostData.isError) {
     toast.error(addNewPostData.error?.data?.msg || addNewPostData.error?.message || "Post creation failed", {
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
  }, [addNewPostData.isSuccess, addNewPostData.isError]);

  return (
    !openAddPostModal ? null : <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) handleClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="new-thread-title" className="w-full max-w-xl rounded-t-3xl bg-white p-6 text-gray-900 shadow-2xl dark:bg-[#1d1d1d] dark:text-white sm:rounded-3xl">
        <div className="mb-6 flex items-center justify-between"><h2 id="new-thread-title" className="text-lg font-semibold">Start a thread</h2><button onClick={handleClose} aria-label="Close" className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-white/10"><RxCross2 size={22} /></button></div>
        {addNewPostData?.isLoading ? <Loading /> : <>
          <div className="flex gap-3"><img src={myInfo?.profilePic || "/image.png"} alt="" className="h-11 w-11 rounded-full object-cover" /><div className="min-w-0 flex-1"><p className="mb-2 font-semibold">{myInfo?.userName}</p>
            <textarea rows={4} className="w-full resize-none bg-transparent text-base outline-none placeholder:text-gray-400" placeholder="What’s happening?" autoFocus value={text || ""} onChange={(e) => setText(e.target.value)} />
            {media && <img src={URL.createObjectURL(media)} alt="Selected attachment" className="mb-3 max-h-72 rounded-2xl object-cover" />}
            <button type="button" aria-label="Add image" onClick={handleMediaRef} className="rounded-full p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-white/10"><FaImages size={20} /></button>
            <input type="file" accept="image/*" className="hidden" ref={mediaRef} onChange={(e) => setMedia(e.target.files?.[0])} />
          </div></div>
          <div className="mt-5 flex items-center justify-between border-t border-gray-200 pt-4 dark:border-white/10"><span className="text-sm text-gray-500">Anyone can reply</span><button onClick={handlePost} disabled={!text?.trim() && !media} className="rounded-full bg-black px-6 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-black">Post</button></div>
        </>}
      </section>
    </div>
  );
};

export default AddPost;
