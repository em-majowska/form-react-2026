import { useState } from "react";
import Header from "./Header";
import Form from "./Form";
import Results from "./Results";

const Content = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [errorMessage, setErrorMessage] = useState(" ");

  return (
    <>
      <Header text={errorMessage ? "CreateAccount" : "Results"} />
      <main>
        {errorMessage ? (
          <Form
            name={name}
            email={email}
            password={password}
            password2={password2}
            errorMessage={errorMessage}
            setName={setName}
            setEmail={setEmail}
            setPassword={setPassword}
            setPassword2={setPassword2}
            setErrorMessage={setErrorMessage}
          />
        ) : (
          <Results
            setErrorMessage={() => {
              setErrorMessage(" ");
            }}
            name={name}
            email={email}
            password={password}
          />
        )}
      </main>
    </>
  );
};

export default Content;
