import React, { useState, useEffect } from "react";
import Heading from "../components/Heading";
import BodyOfPosts from "../components/BodyOfPosts";
import Table from "../components/Table";

export default function HomePages() {
  const initialTodos = [
    { id: 1, author: "Nit224", title: "Nitish", description: "Hello World" },
    { id: 2, author: "JohnDoe", title: "Learn React", description: "Use map method" },
    { id: 3, author: "JaneSmith", title: "Tailwind CSS", description: "Styling components" },
  ];

  const [todos, setTodos] = useState(() => {
    const saved = window.localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : initialTodos;
  });

  useEffect(() => {
    window.localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handlerNewItem = (author, title, description) => {
    if (!author || !title || !description) {
      alert("Please fill all fields");
      return;
    }
    const newTodo = {
      id: todos.length ? Math.max(...todos.map(t => t.id)) + 1 : 1,
      author,
      title,
      description,
    };
    setTodos(prev => [...prev, newTodo]);
  };

  const handlerEditItem = (id, author, title, description) => {
    setTodos(prev => prev.map(todo => {
      if (todo.id === id) {
        return { ...todo, author, title, description };
      }
      return todo;
    }));
  };

  return (
    <div className="addTodo my-5 bg-white p-4 rounded shadow-md">
      <Heading />
      <BodyOfPosts onNewItem={handlerNewItem} onEditItem={handlerEditItem} />
      <Table todos={todos} setTodos={setTodos} onEditItem={handlerEditItem} />
    </div>
  );
}
