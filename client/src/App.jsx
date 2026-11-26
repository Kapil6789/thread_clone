import { useAppState } from "./context/AppContext.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Error from "./pages/Error";
import Home from "./pages/protected/Home";
import ProfileLayout from "./pages/protected/profile/ProfileLayout";
import Replies from "./pages/protected/profile/Replies";
import Repost from "./pages/protected/profile/Repost";
import Threads from "./pages/protected/profile/Threads";
import ProtectedLayout from "./pages/protected/ProtectedLayout";
import Search from "./pages/protected/Search";
import Register from "./pages/Register";
import SinglePost from "./pages/protected/SinglePost";
import LikedPosts from "./pages/protected/LikedPosts";
import { useMyInfoQuery } from "./api.js";

const App = () => {
  const { darkMode, myInfo } = useAppState();
  const { data } = useMyInfoQuery();
  const userId = myInfo?.id ?? myInfo?._id ?? data?.me?.id ?? data?.me?._id;

if (!userId) {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}


  return (
    <>
      <div className={`min-h-screen ${darkMode ? "bg-[#121212] text-gray-100" : "bg-white text-gray-900"}`}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<ProtectedLayout />}>
              <Route index element={<Home />} />
              <Route path="post/:id" element={<SinglePost />} />
              <Route path="search" element={<Search />} />
              <Route path="likes" element={<LikedPosts />} />
              <Route path="profile" element={<ProfileLayout />}>
                <Route path="threads/:id" element={<Threads />} />
                <Route path="replies/:id" element={<Replies />} />
                <Route path="reposts/:id" element={<Repost />} />
              </Route>
            </Route>
            <Route exact path="*" element={<Error />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
};

export default App;
