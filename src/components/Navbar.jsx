
function Navbar() {
  return (
    <nav>
      <h2>GYM GUIDE</h2>

      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#workouts">Workouts</a></li>
        <li><a href="#diet">Diet</a></li>
        <li><a href="#bmi">BMI Calculator</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <a href="#contact" className="join-btn">Join Now</a>
    </nav>
  );
}

export default Navbar;
