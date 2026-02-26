function backToTop() {
  window.scrollTo({ top: 0, left: 0 });
}

export default function BackToTop(props) {
  return (
    <button className="backToTop" onClick={backToTop}>
      BACK TO TOP
    </button>
  );
}
