import React from "react";

const TodoFilter = ({
  filter,
  onFilterChange,
  onClearCompleted,
  totaltodos,
  totalActivetodos,
  totalCompletedtodos,
}) => {
  return (
    <>
      <div className="my-4 card rounded-3">
        <div className="card-body d-flex flex-column gap-2 flex-md-row justify-content-between align-items-start align-items-md-center">
          <div className=" d-flex justify-content-start align-items-center gap-2 gap-md-4">
            <button
              type="button"
              onClick={() => onFilterChange("all")}
              className={
                filter === "all"
                  ? "btn btn-dark py-1 px-3"
                  : "btn btn-light py-1 px-3"
              }
            >
              All
              <span
                className={
                  filter === "all"
                    ? "badge text-bg-light ms-2"
                    : "badge text-bg-secondary ms-2"
                }
              >
                {totaltodos}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onFilterChange("active")}
              className={
                filter === "active"
                  ? "btn btn-dark py-1 px-3"
                  : "btn btn-light py-1 px-3"
              }
            >
              Active
              <span
                className={
                  filter === "active"
                    ? "badge text-bg-light ms-2"
                    : "badge text-bg-secondary ms-2"
                }
              >
                {totalActivetodos}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onFilterChange("completed")}
              className={
                filter === "completed"
                  ? "btn btn-dark py-1 px-3"
                  : "btn btn-light py-1 px-3"
              }
            >
              Completed
              <span
                className={
                  filter === "completed"
                    ? "badge text-bg-light ms-2"
                    : "badge text-bg-secondary ms-2"
                }
              >
                {totalCompletedtodos}
              </span>
            </button>
          </div>
          {totalCompletedtodos > 0 && (
            <button
              type="button"
              className="btn btn-light text-danger py-1 px-3"
              onClick={onClearCompleted}
            >
              Clear Completed
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default TodoFilter;
