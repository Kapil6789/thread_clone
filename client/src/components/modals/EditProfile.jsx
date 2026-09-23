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
      {openEditProfileModal && <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) handleClose(); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="edit-profile-title" className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 text-gray-900 shadow-2xl dark:bg-[#1d1d1d] dark:text-white sm:rounded-3xl">
        {updateProfileData.isLoading ? (
          <div className="h-[60vh]">
            <Loading />
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between"><h2 id="edit-profile-title" className="text-lg font-semibold">Edit profile</h2><button onClick={handleClose} aria-label="Close" className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-white/10"><RxCross2 size={22} /></button></div>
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
                  className="mx-auto h-24 w-24 rounded-full object-cover"
                />
                <button className="mx-auto rounded-full border border-gray-300 px-5 py-2 text-sm font-medium hover:bg-gray-50 dark:border-white/20 dark:hover:bg-white/10" onClick={handlePhoto}>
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
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-500 outline-none dark:border-white/10 dark:bg-white/5"
                />
                <label className="text-sm font-medium">Email</label>
                <input
                  type="text"
                  value={myInfo ? myInfo.email : ""}
                  readOnly
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-500 outline-none dark:border-white/10 dark:bg-white/5"
                />
                <label className="text-sm font-medium">Bio</label>
                <input
                  type="text"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-gray-400 dark:border-white/10 dark:bg-white/5"
                  placeholder={myInfo ? myInfo.bio : ""}
                  value={bio ? bio : ""}
                  onChange={(e) => setBio(e.target.value)}
                />
                <button onClick={handleUpdate} className="mt-2 w-full rounded-full bg-black px-5 py-3 font-semibold text-white hover:bg-gray-800 dark:bg-white dark:text-black">Save changes</button>
            </div>
          </>
        )}
        </section>
      </div>}
    </>
  );
};

export default EditProfile;
