import Button from "@mui/material/Button";
import AccessAlarmIcon from "@mui/icons-material/AccessAlarm";
import Countdown from "./Countdown";

export default function HomepageSeparator(props) {
  return (
    <div className="flexCenter">
      <div className="homepageSeparatorContainer">
        <span style={{ marginLeft: "2%", color: "white" }}>
          {props.message}
        </span>
        <span className="flexCenter" style={{ marginRight: "2%" }}>
          <AccessAlarmIcon sx={{ color: "white" }} />
          <span style={{ paddingLeft: "5%", color: "white" }}>
            {" "}
            {<Countdown />}{" "}
          </span>
        </span>
      </div>
    </div>
  );
}
