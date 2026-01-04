import React from "react";

const EmptyTodo = ({ todos, filter }) => {
  return (
    <>
      {todos.length == 0 && (
        <div className="card rounded-3">
          <div className="card-body d-flex justify-content-center align-items-center flex-column gap-3">
            <i className="bi bi-ui-checks display-4 text-grey"></i>
            <p className="text-grey">No todos found</p>
            <p className="text-grey">
              {filter === "all"
                ? "Add your first todo to get started!"
                : filter === "active"
                ? "No active todos. Great job staying on top of things!"
                : "No completed todos yet. Keep working!"}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default EmptyTodo;
