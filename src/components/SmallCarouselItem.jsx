import { useNavigate } from "react-router";
import Button from "@mui/material/Button";
import { truncate } from "../service/utils";

export default function SmallCarouselItem(props) {
  let navigate = useNavigate();

  function redirect() {
    navigate(`/products/${props.element.id}`);
  }

  return (
    <div className="smallCarouselItemContainer">
      <img
        className="smallCarouselImg"
        src={props.element.images[0]}
        alt=""
        onClick={redirect}
      />
      <div style={{ fontSize: "18px", height: "" }}>
        {/* <div style={{ textAlign: "center" }}>{props.element.name}</div> */}
        <div
          className="justified flexCenter"
          style={{ textAlign: "center", minHeight: "42px" }}
        >
          {truncate(props.element.name, 35)}
        </div>
      </div>
      <div>
        <div>BRL {props.element.price.toFixed(2)}</div>
      </div>
      <Button variant="contained" onClick={redirect}>
        See details
      </Button>
    </div>
  );
}
