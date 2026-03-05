import React from "react";

const Results = (props) => {
  return (
    <div className="container">
      <div className="details">
        <p>
          Name : <span>{props.name}</span>
        </p>
        <p>
          Email : <span>{props.email}</span>
        </p>
        <p>
          Password : <span>{props.password}</span>
        </p>
      </div>
      <button onClick={props.setErrorMessage}>Edit your information</button>
    </div>
  );
};

export default Results;
