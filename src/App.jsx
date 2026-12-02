import Header from "./header";
import Footer from "./Footer";
import Food from "./Food";
import Card from "./Card";
import Button from "./Button";
import Student from "./Student";
import UserGreeting from "./UserGreeting";
import List from "./List";
import MyComponen from "./MyComponen";
import Counter from "./Counter";
import UpdateObject from "./UpdateObject";
import UpdateArray from "./UpdateArray";
import UpdateArrayObject from "./UpdateArrayObject";
import ToDoList from "./ToDoList";
import ComponentA from "./ComponentA";
import Pkce from "./Pkce";
import { AuthContext } from "react-oauth2-code-pkce";
import { useContext, useEffect, useState } from "react";
import AppLayout from "./AppLayout";
import AppRoutes from "./AppRoutes";

function App() {
  const { token, tokenData, logIn, logOut, isAuthenticated } =
    useContext(AuthContext);
  const [menu, setMenu] = useState([]);

  const fetchMenu = async () => {
    if (!token) return; // Don't fetch if token isn't ready yet

    try {
      const response = await fetch("http://localhost:8081/api/v1/menu/roles", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Fetched menu data from API:", data); // Check the exact object keys here
        setMenu(Array.isArray(data) ? data : []);
      } else {
        console.error("API failed with status:", response.status);
      }
    } catch (error) {
      console.warn("API ERROR : ", error);
      setMenu([]);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, [token]);

  return (
    <div className="app">
      <AppLayout menu={menu}>
        <AppRoutes />
      </AppLayout>

      <Header>{/* <MyComponen /> */}</Header>
      <Pkce token={token} login={logIn} logOut={logOut} />

      {/* <MyComponen />
      <Counter />
      <Button />
      <Food />
      {fruits.length > 0 && <List items={fruits} categories="Fruits" />}
      {vegetables.length > 0 && <List items={vegetables} categories="Vegetables" />}
      <Student name="Test" age={30} isStudent={true} />
      <Student />
      <UserGreeting isLoggedIn={true} username="bro" />
      <Card />
      <Card />
      <Card />
      <Card /> */}
      {/* <UpdateObject /> */}
      {/* <UpdateArray /> */}
      {/* <UpdateArrayObject /> */}
      {/* <ToDoList /> */}
      <ComponentA />
      <Footer />
    </div>
  );
}

export default App;

const fruits = [
  { name: "orange", calories: 95 },
  { name: "apple", calories: 120 },
  { name: "banana", calories: 80 },
  { name: "coconut", calories: 50 },
  { name: "pinnaple", calories: 1 },
];

const vegetables = [
  { name: "potatoes", calories: 95 },
  { name: "celery", calories: 120 },
  { name: "carrots", calories: 80 },
  { name: "corn", calories: 50 },
  { name: "broccoli", calories: 1 },
];
