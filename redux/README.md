🧠 Redux + React — Full Detailed Explanation

Redux is a state management library used to store and manage data in one central place.
Instead of passing props deeply or managing complex state in multiple components, Redux provides:

✔ A global store
✔ Predictable state changes
✔ Easy debugging
✔ Organized structure
✔ Clean code for larger apps

You are using Redux Toolkit, which is the recommended modern way to work with Redux.

Your project demonstrates:

Creating slices using createSlice

Managing user and fruit data

Updating the Redux store using dispatch

Retrieving data using useSelector

Using multiple slices together

Deleting items from the store

Connecting React with Redux

📌 1. Redux Slices (State + Reducers)

You created two slices:

✔ userSlice.js

Manages user data:

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [],
};

export const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setUsers: (state, action) => {
      state.users = [...state.users, action.payload];
    },

    deleteUser: (state, action) => {
      state.users = state.users.filter(
        (user, index) => index !== action.payload
      );
    },
  },
});

export const { setUsers, deleteUser } = userSlice.actions;

export default userSlice.reducer;

✔ fruitSlice.js

Manages fruit data:

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  fruits: [],
};

export const fruitSlice = createSlice({
  name: "fruits",
  initialState,
  reducers: {
    setFruits: (state, action) => {
      state.fruits = [...state.fruits, action.payload];
    },

    deleteFruits: (state, action) => {
      state.fruits = state.fruits.filter(
        (fruit, index) => index !== action.payload
      );
    },
  },
});

export const { setFruits, deleteFruits } = fruitSlice.actions;

export default fruitSlice.reducer;

🏛️ 2. Configuring the Redux Store

Both slices are connected inside one store:

import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../slices/userSlice";
import fruitReducer from "../slices/fruitSlice";

const store = configureStore({
  reducer: {
    usersInfo: userReducer,
    fruitsInfo: fruitReducer,
  },
});

export default store;

✔ What this means
Key	Value
usersInfo	user slice state
fruitsInfo	fruit slice state

React components will now use:

state.usersInfo.users
state.fruitsInfo.fruits

🔗 3. Connecting Redux to React

In your main index.js (not shown), you wrap the app using:

<Provider store={store}>
  <App />
</Provider>


This allows all components to access Redux.

📝 4. Adding Data with dispatch(setUsers)

Your Home page takes form input and sends it to Redux:

const dispatch = useDispatch();
dispatch(setUsers(formInput));


This pushes new user data into Redux:

✔ name
✔ age
✔ email
✔ contact

🧺 5. Deleting Data

In the User page:

dispatch(deleteUser(index));


This removes the user at that index from the store.

🍎 6. Fruit Management (About Page)

You repeat the same logic:

Input form for fruit name, price, stock

Add fruit via dispatch(setFruits())

Remove fruit using dispatch(deleteFruits())

Display fruit list using useSelector()

const fruits = useSelector((state) => state.fruitsInfo.fruits);

🔍 7. Getting Data using useSelector()

Example from User page:

const users = useSelector((state) => state.usersInfo.users);


This retrieves the user list from the Redux store.

Same pattern for fruits:

const fruits = useSelector((state) => state.fruitsInfo.fruits);

🧠 8. Why Redux Toolkit Is Better

Your project uses Redux Toolkit (RTK), which is:

✔ Less boilerplate
✔ More readable
✔ Automatically uses Immer.js (mutations allowed safely)
✔ Has built-in best practices
✔ Clean reducer logic

Traditional Redux requires writing actions, action creators, and huge switch statements.
Redux Toolkit simplifies all of this.

💡 9. Summary of How Your Redux App Works
Adding Users (Home Page)

User types data

On submit → dispatch setUsers()

Redux updates usersInfo.users array

User page displays updated list

Deleting Users (User Page)

Click delete → dispatch deleteUser(index)

Redux removes that index

Adding Fruits (About Page)

Similar logic using fruitSlice

Deleting Fruits (About Page)

Removes fruit from Redux store

🏁 Redux Workflow in Your App
Component → dispatch(action) → slice reducer → update state → useSelector() → UI update


This unidirectional flow keeps your app:

✔ Predictable
✔ Easy to maintain
✔ Organized
✔ Scalable