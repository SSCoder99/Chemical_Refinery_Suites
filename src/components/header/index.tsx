import "./header.scss";
import { Col, Row } from "antd";
import UserInfo from "./user_info/user_Info";
import LogoTitle from "./logo_title/logo_title";
import NavHandler from "../navigation/nav_handler/nav_handler";
import { useAppDispatch } from "../../store/hooks";
import { expandNav } from "../../redux/nav_slice";

const Header = () => {
  const dispatch = useAppDispatch();

  const expandCollapse = (state: boolean) => {
    // console.log(state);
    dispatch(expandNav(state));
  };

  return (
    <>
      <Row align="middle">
        <Col span={1}>
          <NavHandler expandNav={expandCollapse} />
        </Col>
        <Col span={11}>
          <LogoTitle />
        </Col>
        <Col span={12}>
          <UserInfo />
        </Col>
      </Row>
    </>
  );
};

export default Header;
