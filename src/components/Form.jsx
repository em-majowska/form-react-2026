const Form = (props) => {
  const checkForm = () => {
    if (!props.name) {
      props.setErrorMessage("Missing name");
    } else if (!props.email) {
      props.setErrorMessage("Missing email");
    } else if (!props.password) {
      props.setErrorMessage("Missing password");
    } else if (props.password.length < 10) {
      props.setErrorMessage("Password is too short");
    } else if (props.password !== props.password2) {
      props.setErrorMessage("Passwords must match");
    } else {
      props.setErrorMessage("");
    }
  };

  return (
    <form
      className="container"
      onSubmit={(event) => {
        event.preventDefault();
        checkForm();
      }}>
      <label forHtml="fullName">
        Name
        <input
          type="text"
          for="fullName"
          id="fullName"
          placeholder="Jean Dupont"
          value={props.name}
          onChange={(event) => {
            props.setName(event.target.value);
          }}
        />
      </label>
      <label forHtml="email">
        Email
        <input
          type="email"
          for="email"
          id="email"
          placeholder="jeandupont@lereacteur.io"
          value={props.email}
          onChange={(event) => {
            props.setEmail(event.target.value);
          }}
        />
      </label>
      <label forHtml="password">
        Password
        <input
          type="password"
          for="password"
          id="password"
          placeholder="lErEaCtEuR2020"
          value={props.password}
          onChange={(event) => {
            props.setPassword(event.target.value);
          }}
        />
      </label>
      <label forHtml="confirm-password">
        Confirm your password
        <input
          type="password"
          for="confirm-password"
          placeholder="lErEaCtEuR2020"
          value={props.password2}
          onChange={(event) => {
            props.setPassword2(event.target.value);
          }}
        />
      </label>
      {props.errorMessage ? (
        <p className="error">{props.errorMessage}</p>
      ) : null}
      <button>Register</button>
    </form>
  );
};

export default Form;
