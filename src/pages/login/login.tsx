/* eslint-disable eqeqeq */
import { useState } from "react";
import "../../index.scss";
import "./login.scss";
import { Col, Row } from "antd";
import LoginContent from "../../components/login_content/login_content";
import LoginForm from "../../components/login_form/login_form";
import useWindowDimensions from "../../utils/resize";
import { useNavigate } from "react-router-dom";
import threeDots from "../../assets/images/3dots.svg";

const Login = () => {
  const [loader, setLoader] = useState<boolean>(false);
  const navigate = useNavigate();
  const verifyLogin = (details: any) => {
    if (details == "Unauthorized") {
    } else {
      setLoader(true);
      // console.log(details.userDetails);
      localStorage.clear();
      localStorage.setItem("user-token", details.token);
      localStorage.setItem("userDetails", JSON.stringify(details.userDetails));
      if (details.userDetails.role == "admin") {
        navigate("/pluginPlay");
      } else {
        navigate("/dashboard");
      }

      setTimeout(() => {
        setLoader(false);
      }, 5000);
    }
  };

  const { height } = useWindowDimensions();
  const stylePro: {} = {
    height: height,
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  };
  return (
    <>
      <div className="login-page">
        <Row>
          <Col span={8} offset={3} style={stylePro}>
            <div className="left-align-info">
              <LoginContent />
            </div>
          </Col>
          <Col span={5} offset={3} style={stylePro} className="ml15">
            <div className="align-loginform algin-login">
              <div className="right-image"></div>
              <div className="top-image">
                <span style={{ marginLeft: "3%" }}>
                  <img src={threeDots} alt=""></img>
                </span>
              </div>

              <LoginForm letsGo={verifyLogin} loading={loader} />
            </div>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default Login;
