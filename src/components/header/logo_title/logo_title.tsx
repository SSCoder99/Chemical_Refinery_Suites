import "./logo_title.scss";
import smgImage from "../../../assets/images/header/cs_logo.png";

const LogoTitle = () => {
  return (
    <>
      <div className="main-title">
        <div className="logo-frame">
          <img src={smgImage} alt="logo" />
        </div>
        <span className="heading-title">Chemical Suites</span>
      </div>
    </>
  );
};

export default LogoTitle;
