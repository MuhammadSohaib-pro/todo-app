import { useState } from "react";

const TodoItem = ({ todo, onToggleTodo, onEditing, onDeleted }) => {
  const [textEditing, setTextEditing] = useState("");
  const [editing, setEditing] = useState(false);

  const handleCancelEditing = () => {
    setTextEditing(todo.title);
    setEditing(false);
  };

  const handleSave = () => {
    if (textEditing.trim()) {
      onEditing(textEditing.trim());
      setEditing(false);
    }
  };

  return (
    <>
      <div className="card mb-3">
        <div className="card-body d-flex justify-content-center align-items-center gap-3">
          <input
            type="checkbox"
            className={
              todo.completed
                ? "form-check-input bg-dark"
                : "form-check-input bg-light"
            }
            checked={todo.completed}
            onChange={onToggleTodo}
          />
          {editing ? (
            <>
              <input
                type="text"
                className="form-control rounded-3 flex-grow-1"
                value={textEditing}
                onChange={(e) => setTextEditing(e.target.value)}
              />
              <button className="btn border-0" onClick={handleSave}>
                <i className="bi bi-check2 text-dark"></i>
              </button>
              <button className="btn border-0" onClick={handleCancelEditing}>
                <i className="bi bi-x text-dark"></i>
              </button>
            </>
          ) : (
            <>
              <p
                className={
                  todo.completed
                    ? "w-100 m-0 text-decoration-line-through text-grey"
                    : "w-100 m-0"
                }
              >
                {todo.title}
              </p>
              <button
                className="btn border-0"
                disabled={todo.completed}
                onClick={() => {
                  setTextEditing(todo.title);
                  setEditing(true);
                }}
              >
                <i
                  className={
                    todo.completed
                      ? "bi bi-pen text-grey"
                      : "bi bi-pen text-dark"
                  }
                ></i>
              </button>
              <button className="btn border-0" onClick={onDeleted}>
                <i className="bi bi-trash3 text-danger"></i>
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default TodoItem;
