import { Outlet } from "react-router-dom";
import Header from "../../components/common/Header";
import AddPost from "../../components/modals/AddPost";
import EditProfile from "../../components/modals/EditProfile";
import MainMenu from "../../components/menu/MainMenu";
import MyMenu from "../../components/menu/MyMenu";

const ProtectedLayout = () => {

  return (
    <main className="mx-auto min-h-screen w-full overflow-hidden">
      <Header />
      <AddPost />
      <EditProfile />
      <MainMenu />
      <MyMenu />
      <Outlet />
    </main>
  );
};

export default ProtectedLayout;
