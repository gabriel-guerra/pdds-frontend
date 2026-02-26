export default function HorizontalScrollableListItem(props) {
  return (
    <li className="horizontalItem">
      <img
        className="horizontalListItemImg"
        src={props.image}
        alt=""
        onClick={() => props.selectIndex(props.id)}
      />
    </li>
  );
}
