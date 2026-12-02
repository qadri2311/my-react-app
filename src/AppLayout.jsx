import AppHeader from "./Component/AppHeader";
import Sidebar from "./Component/Sidebar";

function AppLayout(props) {
  const menu = props.menu;

  return (
    <div className="main-container">
      <Sidebar menu={menu} />
      <div className="content-container">
        <AppHeader />
        <main className="detail-container">{props.children}</main>
      </div>
    </div>
  );
}

export default AppLayout;
