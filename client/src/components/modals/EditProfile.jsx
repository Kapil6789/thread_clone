import { useEffect, useRef, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { useAppDispatch, useAppState } from "../../context/AppContext.jsx";
import { editProfileModal } from "../../context/AppContext.jsx";
import { useParams } from "react-router-dom";
import {useUserDetailsQuery,useUpdateProfileMutation} from "../../api.js";

import Loading from "../common/Loading";
import { Bounce, toast } from "react-toastify";

const EditProfile = () => {
  const { openEditProfileModal, myInfo } = useAppState();

  const [pic, setPic] = useState();
  const [bio, setBio] = useState();

  const params = useParams();
  const imgRef = useRef();
  const dispatch = useAppDispatch();

  const [updateProfile, updateProfileData] = useUpdateProfileMutation();
  const { refetch } = useUserDetailsQuery(params?.id);

  const handlePhoto = () => {
    imgRef.current.click();
  };

  const handleClose = () => {
    dispatch(editProfileModal(false));
  };

  const handleUpdate = async () => {
    if (pic || bio) {
      const data = new FormData();
      if (bio) {
        data.append("text", bio);
      }
      if (pic) {
        data.append("media", pic);
      }
      await updateProfile(data);
    }
    dispatch(editProfileModal(false));
  };

  useEffect(() => {
    if (updateProfileData.isSuccess) {
      refetch();
      toast.success(updateProfileData.data?.msg || "Profile updated", {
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
    if (updateProfileData.isError) {
      toast.error(updateProfileData.error?.data?.msg || updateProfileData.error?.message || "Profile update failed", {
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
  }, [updateProfileData.isError, updateProfileData.isSuccess]);

  return (
    <>
      {openEditProfileModal && <div className="fixed inset-0 z-50 flex items-end justify-center bg-violet-950/45 p-0 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) handleClose(); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="edit-profile-title" className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] border border-violet-100 bg-white p-6 text-gray-900 shadow-2xl shadow-violet-950/30 dark:border-white/10 dark:bg-[#17131d] dark:text-white sm:rounded-[2rem]">
        {updateProfileData.isLoading ? (
          <div className="h-[60vh]">
            <Loading />
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-300">Your presence</p><h2 id="edit-profile-title" className="mt-1 text-xl font-black tracking-tight">Edit profile</h2></div><button onClick={handleClose} aria-label="Close" className="rounded-2xl bg-violet-50 p-2.5 text-violet-700 transition hover:bg-violet-100 dark:bg-white/5 dark:text-violet-200 dark:hover:bg-white/10"><RxCross2 size={20} /></button></div>
            <div className="flex flex-col gap-4">
                <img
                  src={
                    pic
                      ? URL.createObjectURL(pic)
                      : myInfo
                      ? myInfo.profilePic
                      : ""
                  }
                  alt={myInfo ? myInfo.userName : ""}
                  className="mx-auto h-24 w-24 rounded-full border-4 border-white object-cover shadow-xl ring-4 ring-violet-200 dark:border-[#17131d] dark:ring-violet-500/20"
                />
                <button className="mx-auto rounded-full bg-violet-50 px-5 py-2 text-sm font-bold text-violet-800 transition hover:bg-violet-50 hover:text-violet-700 dark:bg-white/5 dark:text-violet-200 dark:hover:bg-white/10" onClick={handlePhoto}>
                  Change
                </button>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  ref={imgRef}
                  onChange={(e) => setPic(e.target.files[0])}
                />
                <label className="text-sm font-medium">Username</label>
                <input
                  type="text"
                  value={myInfo ? myInfo.userName : ""}
                  readOnly
                  className="w-full rounded-2xl border border-violet-100 bg-violet-50/40 px-4 py-3 text-sm text-gray-500 outline-none dark:border-white/10 dark:bg-white/[0.04]"
                />
                <label className="text-sm font-medium">Email</label>
                <input
                  type="text"
                  value={myInfo ? myInfo.email : ""}
                  readOnly
                  className="w-full rounded-2xl border border-violet-100 bg-violet-50/40 px-4 py-3 text-sm text-gray-500 outline-none dark:border-white/10 dark:bg-white/[0.04]"
                />
                <label className="text-sm font-medium">Bio</label>
                <input
                  type="text"
                  className="w-full rounded-2xl border border-violet-100 bg-white px-4 py-3 text-sm outline-none transition focus:border-violet-300 focus:ring-4 focus:ring-violet-100 dark:border-white/10 dark:bg-white/[0.04] dark:focus:border-violet-400/40 dark:focus:ring-violet-900/20"
                  placeholder={myInfo ? myInfo.bio : ""}
                  value={bio ? bio : ""}
                  onChange={(e) => setBio(e.target.value)}
                />
                <button onClick={handleUpdate} className="mt-2 w-full rounded-full bg-gradient-to-r from-violet-600 via-violet-600 to-violet-500 px-5 py-3 font-bold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5">Save changes</button>
            </div>
          </>
        )}
        </section>
      </div>}
    </>
  );
};

export default EditProfile;
