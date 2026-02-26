import { useNavigate } from "react-router";
import StarIcon from "@mui/icons-material/Star";
import { truncate } from "../service/utils";

export default function ProductsGridItem(props) {
  let navigate = useNavigate();

  function redirect() {
    navigate(`/products/${props.element.id}`);
  }

  return (
    <div className="">
      <img
        className="smallCarouselImg"
        src={props.element.images[0]}
        alt=""
        onClick={redirect}
      />
      <div style={{ fontSize: "18px" }}>
        <div className="ellipsis">{props.element.name}</div>
      </div>
      <div>
        <div>BRL {props.element.price.toFixed(2)}</div>
      </div>
      <p className="justified">{truncate(props.element.description, 165)}</p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-evenly",
          width: "100%",
        }}
      >
        <div className="flexCenter">
          <StarIcon /> {props.element.rating}
        </div>
        <span className="hoverLink" onClick={redirect}>
          {"See details >>"}
        </span>
      </div>
    </div>
  );
}
