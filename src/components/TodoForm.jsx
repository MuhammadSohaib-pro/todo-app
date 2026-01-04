import React from "react";

const TodoForm = ({ text, setText, handleFormSubmit }) => {
  return (
    <>
      <div className="card rounded-3">
        <div className="card-body">
          <form
            onSubmit={handleFormSubmit}
            className="d-flex justify-content-center align-items-center gap-4"
          >
            <input
              type="text"
              className="form-control rounded-3 flex-grow-1"
              placeholder="Add a new todo..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button
              className={
                text
                  ? "btn btn-dark px-5 py-2 text-nowrap rounded-3"
                  : "btn btn-dark disabled px-5 py-2 text-nowrap rounded-3"
              }
            >
              <i className="bi bi-plus"></i>
              Add Todo
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default TodoForm;
