import React from "react";
import { AiOutlineDelete } from "react-icons/ai";
import { FaUserEdit } from "react-icons/fa";

export default function Table({ todos, setTodos, onEditItem }) {
  if (!todos || todos.length === 0) {
    return (
      <div className="bg-white rounded-2xl text-xl text-center p-7 m-3">
        No Todos to display
      </div>
    );
  }

  const handlerDelete = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const handlerEdit = (todo) => {

    onEditItem(todo.id, todo.author, todo.title, todo.description);
  };

  return (
    <table className="min-w-full rounded-2xl">
      <thead className="border bg-red-500">
        <tr>
          <th className="border border-red-500 text-white px-4 py-2">Author</th>
          <th className="border border-red-500 text-white px-4 py-2">Title</th>
          <th className="border border-red-500 text-white px-4 py-2">Description</th>
          <th className="border border-red-500 text-white px-4 py-2">Action</th>
        </tr>
      </thead>
      <tbody>
        {todos.map(todo => (
          <tr key={todo.id}>
            <td className="border border-white font-semibold text-xl text-center hover:bg-blue-50 bg-white px-4 py-2">
              {todo.author}
            </td>
            <td className="border border-white bg-white text-center hover:bg-blue-50 px-4 py-2">
              {todo.title}
            </td>
            <td className="border border-white bg-white text-center hover:bg-blue-50 px-4 py-2">
              {todo.description}
            </td>
            <td className="border border-white bg-white text-center hover:bg-blue-50 px-4 py-2 flex justify-center">
              <FaUserEdit
                className="size-7 mr-10 cursor-pointer"
                onClick={() => handlerEdit(todo)}
              />
              <AiOutlineDelete
                className="size-7 ml-10 cursor-pointer"
                onClick={() => handlerDelete(todo.id)}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
