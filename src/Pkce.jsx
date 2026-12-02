import { useEffect, useState } from "react";

function Pkce(props) {
  const token = props.token;
  const logIn = props.logIn;
  const logOut = props.logOut;
  const [message, setMessage] = useState("");

  useEffect(() => {}, [token]);

  const fetchHello = async () => {
    try {
      const response = await fetch("http://localhost:8081/api/v1/hello", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "text/plain; charset=utf-8",
        },
      });

      if (response.ok) {
        setMessage(response.text());
      }
    } catch (error) {
      console.warn("API ERROR : ", error);
      setMessage("API ERROR");
    }
  };

  return (
    <div>
      <button onClick={fetchHello}>hit endpoint</button>
      <h3>message : {message}</h3>
      pkce {token}
      {token ? (
        <button onClick={() => logOut()}>logOut</button>
      ) : (
        <button onClick={() => logIn()}>logIn</button>
      )}
    </div>
  );
}

export default Pkce;
