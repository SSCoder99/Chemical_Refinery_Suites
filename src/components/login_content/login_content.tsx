/* eslint-disable @typescript-eslint/no-unused-vars */
import "./login_content.scss";
import { Button, Typography } from "antd";
import LogoTitle from "../header/logo_title/logo_title";

const LoginContent = () => {
  // const { Paragraph} = Typography;
  return (
    <>
      <LogoTitle />
      {/* <Paragraph className='title'></Paragraph> */}

      <p className="firstHeading"> Unleash the </p>
      <p className="secondHeading"> power of AI </p>
      <p className="thirdHeading"> predictions </p>

      <p className="dec">
        Maximize the true power of your data with our AI Predictions. Designed
        to meet the needs and expectations, giving you clear and concise view of
        what is happening in your gas plant. See the big picture and make better
        decisions with Chemical Suites.
      </p>
    </>
  );
};

export default LoginContent;
