/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from "react";
import "./login_form.scss";
import { Typography, Input, Button } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import LoginService from "../../services/loginService";

const { Title, Text } = Typography;

const LoginForm = (props: any) => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [password, setPassword] = useState<string>("");
  const [userName, setuserName] = useState<string>("");
  const [btnEnable, setBtnEnable] = useState<boolean>(true);
  var [errorMessage, setErrorMessage] = useState<string>("");

  const passwordChange = (e: any) => {
    setPassword(e.target.value);
    if (e.target.value.length > 7 && userName) {
      setBtnEnable(false);
    } else {
      setBtnEnable(true);
    }
  };

  const letsGo = async () => {
    try {
      const result = await LoginService(userName, password);
      // console.log("Success Message --- ", result); // Display login success message
      props.letsGo(result);
    } catch (error: any) {
      let errorResponse = error.data.data;
      console.error("Error Message in Login Form --- ", errorResponse);
      setErrorMessage(errorResponse.data);
      errorMessage = errorResponse.data;
      // console.log("SetState Message -- ", errorMessage);
    }
  };
  return (
    <>
      <div className="inner-login">
        <Title level={2} className="login-title">
          {" "}
          Login
        </Title>
        <Text className="email-label">Aramco Email</Text>
        <Input
          suffix="@aramco.com"
          className="input-login"
          onChange={(e) => setuserName(e.target.value + "@aramco.com")}
        />
        <Text className="password-label">Aramco Password</Text>
        <Input.Password
          className="input-login"
          onChange={passwordChange}
          minLength={8}
          placeholder="input password"
          visibilityToggle={{
            visible: passwordVisible,
            onVisibleChange: setPasswordVisible,
          }}
        />

        <div className="error">{errorMessage}</div>
        <div className="btns">
          <Button
            onClick={letsGo}
            className={`login-btn ${btnEnable ? "" : "btn-active"}`}
            // disabled={btnEnable}
          >
            {props.loading ? <LoadingOutlined /> : `Let's Go`}
          </Button>
        </div>
      </div>
    </>
  );
};

export default LoginForm;
