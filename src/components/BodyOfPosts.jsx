import React, { useState, useRef } from "react";

export default function BodyOfPosts({ onNewItem, onEditItem }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const authorName = useRef();
  const titleName = useRef();
  const descriptionName = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const todoAuthor = authorName.current.value;
    const todoTitle = titleName.current.value;
    const todoDescription = descriptionName.current.value;

    if (isEditing) {
      onEditItem(editId, authorName, titleName, descriptionName);
      setIsEditing(false);
      setEditId(null);
    } else {
      onNewItem(todoAuthor, todoTitle, todoDescription);
    }
    authorName.current.value=""
    titleName.current.value=""
    descriptionName.current.value =""
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        ref={authorName}
        placeholder="Author"
        className="border px-2 py-1 mr-2"
      />
      <input
        ref={titleName}
        placeholder="Title"
        className="border px-2 py-1 mr-2"
      />
      <input
        ref={descriptionName}
        placeholder="Description"
        className="border px-2 py-1 mr-2 mt-3 rounded"
      />
      <button
        type="submit"
        className="px-4 py-1 bg-blue-500 text-white rounded"
      >
        {isEditing ? "Update" : "Save"}
      </button>
    </form>
  );
}
