import LogoTitle from "../header/logo_title/logo_title";
import "./pluginPlayContent.scss";
const PluginPlayContent = () => {
  const userDetail = JSON.parse(localStorage.getItem("userDetails") || "{}");
  const capitalizedUserEmail =
    userDetail.email.charAt(0).toUpperCase() + userDetail.email.slice(1);

  return (
    <>
      <LogoTitle />
      <h1 className="title">
        <span className="welc">Welcome,</span>
        <span className="u-name">{capitalizedUserEmail?.split("@")[0]} !</span>
      </h1>
      <span className="desc">Fueling innovations for all gas plant </span>
      <span className="desc">under one unified ecosystem</span>
    </>
  );
};
export default PluginPlayContent;
