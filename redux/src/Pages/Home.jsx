import React from "react";
import Navbar from "../Components/Navbar.jsx";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setUsers } from "../slices/userSlice.js";

function Home() {
  const dispatch = useDispatch();

  const [formInput, setFormInput] = useState({
    name: "",
    age: "",
    email: "",
    contact: "",
  });

  const handleChange = (event) => {
    // console.log(event.target.value);
    const { name, value } = event.target;
    // console.log(name,value)
    setFormInput((currInput) => {
      return {
        ...currInput,
        [name]: value,
      };
    });
  };

  // console.log(formInput)

  const addUser = (event) => {
    event.preventDefault(); //to stop the refresh when click the form button
    dispatch(setUsers(formInput));
  };

  return (
    <div>
      <form className="p-5">
        <label>Name: </label>
        <br />
        <input
          name="name"
          type="text"
          value={formInput.name}
          onChange={handleChange}
        />
        <br />

        <label>Age: </label>
        <br />
        <input
          name="age"
          type="number"
          value={formInput.age}
          onChange={handleChange}
        />
        <br />

        <label>Email: </label>
        <br />
        <input
          name="email"
          type="text"
          value={formInput.email}
          onChange={handleChange}
        />
        <br />

        <label>Contact: </label>
        <br />
        <input
          name="contact"
          type="number"
          value={formInput.contact}
          onChange={handleChange}
        />
        <br />

        <button onClick={addUser}>Add</button>
      </form>
    </div>
  );
}

export default Home;
