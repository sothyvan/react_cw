import React from "react";

// Your task is to dynamically apply a CSS class (active) to the <p>Style me</p> element
// The class should be applied when the <button> is clicked, then removed, then applied gain etc.
export default function App() {
  const [isActive, setIsActive] = React.useState(false);

  function handleToggle() {
    setIsActive((prev) => !prev);
  }

  return (
    <div>
      <p className={isActive ? "active" : ""}>Style me!</p>
      <button onClick={handleToggle}>Toggle style</button>
    </div>
  );
}
