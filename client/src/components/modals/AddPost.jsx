import { RxCross2 } from "react-icons/rx";
import { FaImages } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppState } from "../../context/AppContext.jsx";
import { addPostModal } from "../../context/AppContext.jsx";
import { useAddPostMutation } from "../../api.js";
import Loading from "../common/Loading";
import { Bounce, toast } from "react-toastify";
import SpellcheckSuggestions from "../common/SpellcheckSuggestions.jsx";

const AddPost = () => {
  const { openAddPostModal, myInfo } = useAppState();

  const [addNewPost, addNewPostData] = useAddPostMutation();


  const [text, setText] = useState("");
  const [media, setMedia] = useState();

  const mediaRef = useRef();
  const textRef = useRef();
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
      setText("");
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
    !openAddPostModal ? null : <div className="fixed inset-0 z-50 flex items-end justify-center bg-violet-950/45 p-0 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) handleClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="new-thread-title" className="w-full max-w-xl overflow-hidden rounded-t-[2rem] border border-violet-100 bg-white p-6 text-gray-900 shadow-2xl shadow-violet-950/30 dark:border-white/10 dark:bg-[#17131d] dark:text-white sm:rounded-[2rem]">
        <div className="mb-6 flex items-center justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-300">Create something</p><h2 id="new-thread-title" className="mt-1 text-xl font-black tracking-tight">Start a thread</h2></div><button onClick={handleClose} aria-label="Close" className="rounded-2xl bg-violet-50 p-2.5 text-violet-700 transition hover:bg-violet-100 dark:bg-white/5 dark:text-violet-200 dark:hover:bg-white/10"><RxCross2 size={20} /></button></div>
        {addNewPostData?.isLoading ? <Loading /> : <>
          <div className="flex gap-3"><img src={myInfo?.profilePic || "/image.png"} alt="" className="h-11 w-11 rounded-full object-cover" /><div className="min-w-0 flex-1"><p className="mb-2 font-semibold">{myInfo?.userName}</p>
            <textarea ref={textRef} rows={4} spellCheck className="w-full resize-none rounded-2xl border border-violet-100 bg-violet-50/40 p-4 text-base outline-none transition placeholder:text-gray-400 focus:border-violet-300 focus:ring-4 focus:ring-violet-100 dark:border-white/10 dark:bg-white/[0.03] dark:focus:border-violet-400/40 dark:focus:ring-violet-900/20" placeholder="What’s happening?" autoFocus value={text} onChange={(e) => setText(e.target.value)} />
            <SpellcheckSuggestions text={text} onChange={setText} inputRef={textRef} />
            {media && <img src={URL.createObjectURL(media)} alt="Selected attachment" className="mb-3 max-h-72 rounded-2xl object-cover" />}
            <button type="button" aria-label="Add image" onClick={handleMediaRef} className="rounded-2xl bg-violet-50 p-3 text-violet-700 transition hover:bg-violet-50 hover:text-violet-700 dark:bg-white/5 dark:text-violet-200 dark:hover:bg-white/10"><FaImages size={18} /></button>
            <input type="file" accept="image/*" className="hidden" ref={mediaRef} onChange={(e) => setMedia(e.target.files?.[0])} />
          </div></div>
          <div className="mt-5 flex items-center justify-between border-t border-violet-100 pt-4 dark:border-white/10"><span className="text-sm font-medium text-gray-500">Anyone can reply</span><button onClick={handlePost} disabled={!text?.trim() && !media} className="rounded-full bg-gradient-to-r from-violet-600 via-violet-600 to-violet-500 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-40">Post</button></div>
        </>}
      </section>
    </div>
  );
};

export default AddPost;
