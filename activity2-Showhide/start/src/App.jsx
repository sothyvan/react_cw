import React from "react";

// Conditionally show a warning dialog once a user has clicked DELETE button.
// Inside that dialog, dismiss the warning (i.e., remove the warning box from the screen) once a user has clicked PROCEED button
export default function App() {
  const [dialogVisible, setDialogVisible] = React.useState(false);

  return (
    <div>
      {dialogVisible && (
        <div id="alert">
          <h2>Are you sure?</h2>
          <p>These changes can't be reverted!</p>
          <button onClick={() => setDialogVisible(false)}>Proceed</button>
        </div>
      )}

      {!dialogVisible && (
        <button onClick={() => setDialogVisible(true)}>Delete</button>
      )}
    </div>
  );
}
