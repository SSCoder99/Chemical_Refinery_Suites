import "./navigation.scss";
import { Drawer } from "antd";
import NavContent from "./nav_content/nav_content";
import NavExpand from "./nav_expand/nav_expand";
import { useAppSelector, useAppDispatch } from "../../store/hooks";
import { expandNav, navFalg } from "../../redux/nav_slice";
import { useNavigate } from "react-router-dom";

const Navigation = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  let navF = useAppSelector(navFalg);

  const onClose = () => {
    dispatch(expandNav(false));
  };
  const logout = () => {
    localStorage.clear();
    navigate("/auth/login");
    dispatch(expandNav(false));
  };

  const navigation = (path: string) => {
    navigate(path);
  };
  return (
    <>
      <div className="left-nav">
        {navF ? (
          <Drawer
            title="Nav Bar"
            placement="left"
            closable={false}
            onClose={onClose}
            open={navF}
            width={232}
            className="expand"
          >
            <NavExpand navigate={navigation} logout={logout} />
          </Drawer>
        ) : (
          <NavContent navigate={navigation} logout={logout} />
        )}
      </div>
    </>
  );
};

export default Navigation;
