import React from "react";
import { useState } from "react";

const postUrlData = "http://localhost:5011/api/users/datapost";

const PostUser = () => {
  const [email, setEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const userHandler = async (e) => {
    e.preventDefault();
    try {
      const dataDetails = await fetch(postUrlData, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userName,
          email,
          password,
        }),
      });
      const data = await dataDetails.json();
      console.log("data", dataDetails);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <form onSubmit={userHandler}>
        <h3>Username:</h3>
        <input
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />
        <h3>Password:</h3>
        <input
          type="text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <h3>Email:</h3>
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default PostUser;
