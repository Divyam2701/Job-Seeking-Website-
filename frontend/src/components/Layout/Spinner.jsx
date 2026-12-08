/* eslint-disable react/prop-types */
// eslint-disable-next-line no-unused-vars
import React from "react";

const Spinner = ({ message = "Loading...", size = 48 }) => {
  return (
    <div className="spinner_wrapper" role="status" aria-live="polite">
      <div
        className="spinner"
        style={{ width: size, height: size, borderWidth: Math.max(size / 10, 3) }}
      />
      {message && <p>{message}</p>}
    </div>
  );
};

export default Spinner;
