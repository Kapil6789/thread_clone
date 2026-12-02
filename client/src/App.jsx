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
  useMyInfoQuery();
  const userId = myInfo?.id ?? myInfo?._id;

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
      <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "dark bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-950/30 via-[#100d16] to-violet-950/20 text-gray-100" : "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-100/70 via-[#fcfbff] to-violet-50 text-slate-900"}`}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<ProtectedLayout />}>
              <Route index element={<Home />} />
              <Route path="post/:id" element={<SinglePost />} />
              <Route path="search" element={<Search />} />
              <Route path="likes" element={<LikedPosts />} />
              <Route path="profile">
                <Route path="threads/:id" element={<ProfileLayout />}>
                  <Route index element={<Threads />} />
                </Route>
                <Route path="replies/:id" element={<ProfileLayout />}>
                  <Route index element={<Replies />} />
                </Route>
                <Route path="reposts/:id" element={<ProfileLayout />}>
                  <Route index element={<Repost />} />
                </Route>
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
