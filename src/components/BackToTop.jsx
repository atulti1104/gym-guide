
function BackToTop() {
  function goToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  return (
    <button className="back-to-top" onClick={goToTop}>
      ↑
    </button>
  );
}

export default BackToTop;
