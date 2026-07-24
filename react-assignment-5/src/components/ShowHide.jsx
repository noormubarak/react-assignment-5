import { useState } from "react";
import "./Card.css";

function ShowHide() {
  const [show, setShow] = useState(false);

  return (
    <div className="card">
      <h2>Show / Hide Paragraph</h2>

      <button onClick={() => setShow(!show)}>
        {show ? "Hide Paragraph" : "Show Paragraph"}
      </button>

      {show && (
        <p>
          React makes it painless to create interactive user interfaces using
          state and components.
        </p>
      )}
    </div>
  );
}

export default ShowHide;