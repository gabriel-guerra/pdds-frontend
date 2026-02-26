import { useNavigate } from "react-router";
import "../styles/HighlightCarouselStyles.css";

export default function HighlightCarouselItem(props) {
  let navigate = useNavigate();

  function redirect() {
    navigate(`/products/${props.element.id}`);
  }

  return (
    <div className="carouselItemContainer" onClick={redirect}>
      <div className="carouselItemHeaderContainer">
        <div className="carouselItemHeader">{props.element.name}</div>
      </div>

      <div className="carouselItemImgWrapper">
        <img className="carouselItemImg" src={props.element.images[0]} alt="" />
      </div>

      <div className="carouselItemFooter">
        <div>starting at BRL {props.element.price.toFixed(2)}</div>
      </div>
    </div>
  );
}
