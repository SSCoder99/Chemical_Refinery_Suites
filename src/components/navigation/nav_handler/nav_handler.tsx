import navHandlerCollapse from "../../../assets/images/nav_handler_collapse.svg";
import closeIcon from "../../../assets/images/closeIcon2.svg";
import "./nav_handler.scss";
import { useAppSelector } from "../../../store/hooks";
import { navFalg } from "../../../redux/nav_slice";
// import CloseOutlined from "@ant-design/icons";

const NavHandler = (props: any) => {
  let navF = useAppSelector(navFalg);
  const navHandlerFlip = () => {
    if (navF) {
      props.expandNav(false);
    } else {
      props.expandNav(true);
    }
  };
  return (
    <>
      <div className="nav-handler-pin" onClick={navHandlerFlip}>
        <img src={navF ? closeIcon : navHandlerCollapse} alt="expand" />
      </div>
    </>
  );
};

export default NavHandler;
