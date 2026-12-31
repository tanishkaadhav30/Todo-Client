import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";
import { Axis3DIcon, BookOpen, Circle, CircleCheckBig, Dumbbell, Info } from "lucide-react";

const CATEGORY_ICONS = {
  learning: <BookOpen />,
  health: <Dumbbell />,
  other: <Info />,
};

function App() {
  const [todoItems, setToDoItems] = useState([]);
  const [newToDoItem, setNewToDoItem] = useState({
    todoItem: "",
    priority: "high",
    category: "learning"
  });

  async function getToDoItems() {
    const response = await axios.get("http://localhost:5004/todo");

    const todoItemsFromAPI = response.data.data;

    setToDoItems(todoItemsFromAPI);
    console.log(todoItemsFromAPI);
  }

  async function markToItemsAsDone(todoItem) {
    const response = await axios.patch("http://localhost:5004/todo", {
      todoItem: todoItem,
    });
    getToDoItems();
  }

  async function addItem() {
    const response = await axios.post("http://localhost:5004/todo", newToDoItem,
    );
    console.log(response.data);
    getToDoItems();
  }

  useEffect(() => {
    getToDoItems();
  }, [])

  return (
    <>
      <h1>  API Calls </h1>
      <div className="todo-list">
        {todoItems.map((todo, i) => {
          const { todoItem, status, priority, category } = todo;

          return (
            <div
              key={i}
              className="todoCard"
              style={{ borderColor: status == "done" ? "green" : "red" }} >
              <h1 className="todoitem">{todoItem}</h1>
              <span className="priority">{priority}</span>
              <div className="category-icon">
                <p>{CATEGORY_ICONS[category] || CATEGORY_ICONS["other"]} </p>

                <span>
                  {status == "done" ? (
                    <CircleCheckBig style={{ color: "green" }} />) : (
                    <Circle onClick={() => { markToItemsAsDone(todoItem) }} />
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </div>


      <div className="add-todo">
        <input type="text"
          value={newToDoItem.todoItem}
          onChange={(e) => {
            setNewToDoItem({
              ...newToDoItem,
              todoItem: e.target.value
            });
          }}
          className="input-todo"
        />
        <div>
          <select value={newToDoItem.category}
            onChange={(e) => {
              setNewToDoItem({
                ...newToDoItem,
                category: e.target.value
              });
            }}
            className="input-category"
          >
            <option value="learning"> Learning </option>
            <option value="health"> Health </option>
            <option value="others"> Others </option>
          </select>

          <select
            value={newToDoItem.priority}
            onChange={(e) => {
              setNewToDoItem({ ...newToDoItem, priority: e.target.value });
            }}
            className="input-priority"
          >
            <option value="low"> Low </option>
            <option value="medium"> Medium </option>
            <option value="high"> High </option>
          </select>
        </div>
        <button type="button" className="btn-add" onClick={addItem}>Add Item</button>
      </div>
    </>
  );
}

export default App;