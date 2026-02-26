export default function MainProductDisplay(props) {
  function clickImg() {
    console.log(props.key);
  }

  return (
    <div>
      <img
        className="flexCenter mainImageDisplay"
        style={{}}
        src={props.element}
        alt=""
        onClick={clickImg}
      />
    </div>
  );
}
