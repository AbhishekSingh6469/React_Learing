

import { useState } from "react";

export default function Form() {

  let [formData, setFormData] = useState({
    fullName: "",
    username: "",
    password: ""
  });

  let handleInputChange = (event) => {
    // let fieldName = event.target.name;     // correct
    // let newValue = event.target.value;     // was missing

    setFormData((currData) => {
      return { ...currData, [event.target.name]: event.target.name.vlaue };  // correct update
    });
  };

  let handleSubmit = (event) => {
    event.preventDefault();   // spelling fixed

    setFormData({
      fullName: "",
      username: "",
      password: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>

      <label htmlFor="fullName">Full Name:-</label>
      <input 
        type="text"
        placeholder="Enter the Name.."
        value={formData.fullName}
        onChange={handleInputChange}
        id="fullName"
        name="fullName"
      />
      <br />

      <label htmlFor="username">UserName:-</label>
      <input 
        type="text"
        placeholder="Enter the username.."
        value={formData.username}
        onChange={handleInputChange}
        id="username"
        name="username"     // FIXED (was wrong)
      />
      <br />

      <label htmlFor="password">Password:-</label>
      <input 
        type="password"
        placeholder="Enter the password.."
        value={formData.password}   // FIXED (was formData.username)
        onChange={handleInputChange}
        id="password"
        name="password"
      />
      <br />

      <button type="submit">Submit</button>
    </form>
  );
}
