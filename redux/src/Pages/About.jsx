import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { deleteFruits, setFruits } from "../slices/fruitSlice";

function About() {
  const dispatch = useDispatch();

  const [formInput, setFormInput] = useState({
    name: "",
    price: "",
    stock: "",
  });

  console.log(formInput);
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormInput((currInput) => {
      return {
        ...currInput,
        [name]: value,
      };
    });
  };

  const addFruit = (event) => {
    event.preventDefault();
    dispatch(setFruits(formInput));
  };

  // Get the data from the store and delete option
  const fruits = useSelector((state) => state.fruitsInfo.fruits);
  console.log(fruits);

  const deleteFruitInfo = (index) => {
    dispatch(deleteFruits(index));
  };

  return (
    <div className="m-5 py-10 pl-5">
      <form>
        <label>Fruit Name: </label>
        <input
          type="text"
          name="name"
          value={formInput.name}
          onChange={handleChange}
        />
        <br />
        <br />

        <label className="mr-11">Price: </label>
        <input
          type="number"
          name="price"
          value={formInput.price}
          onChange={handleChange}
        />
        <br />
        <br />

        <label className="mr-10">Stock: </label>
        <input
          type="number"
          name="stock"
          value={formInput.stock}
          onChange={handleChange}
        />
        <br />
        <br />

        <button onClick={addFruit} className="ml-22">
          Add
        </button>
      </form>

      <div>
        <h1 className="font-semibold my-5">Fruits List</h1>
        {fruits?.map((fruit, index) => {
          return (
            <div key={index}>
              <h2>Fruit Name: {fruit.name}</h2>
              <h3>Fruit Price: {fruit.price}</h3>
              <h3>Fruit Stock: {fruit.stock}</h3>
              <button onClick={() => deleteFruitInfo(index)} className="ml-22">
                Remove
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default About;
