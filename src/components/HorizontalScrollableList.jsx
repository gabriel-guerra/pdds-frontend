import "../styles/ProductPageStyles.css";
import { useRef, useEffect } from "react";
import HorizontalScrollableListItem from "./HorizontalScrollableListItem";

export default function HorizontalScrollableList(props) {
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const onWheel = (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      el.removeEventListener("wheel", onWheel);
    };
  }, []);

  return (
    <ul ref={listRef} className="horizontalList">
      {props.images.map((element, index) => (
        <HorizontalScrollableListItem
          key={index}
          id={index}
          image={element}
          selectIndex={props.selectIndex}
        />
      ))}
    </ul>
  );
}
