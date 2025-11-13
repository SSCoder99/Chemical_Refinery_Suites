/* eslint-disable @typescript-eslint/no-unused-vars */
import "./user_info.scss";
import notification from "../../../assets/images/notification.svg";
import setting from "../../../assets/images/settings.svg";
import kIcon from "../../../assets/images/k-icon.svg";
// import { Avatar } from 'antd';


const UserInfo = () => {
  return (
    <>
      <div className="user-info">
        <img src={notification} style={{ width: "4%", marginTop: "1%" }} alt="notification" />
        <img src={setting} style={{ width: "4%", marginTop: "1%" }} alt="settings" />
        <img src={kIcon} style={{ width: "4%", marginTop: "1%" }} alt="kIcon" />
        {/* <Avatar className='avatar-style'><span>K</span></Avatar> */}
      </div>
    </>
  );
};

export default UserInfo;
