import React from "react";

const TodoStats = ({ totaltodos, totalActivetodos, totalCompletedtodos }) => {
  return (
    <>
      <div className="card my-4">
        <div className="card-body d-flex justify-content-center align-items-center gap-3">
          <p className="m-0">
            Total: {totaltodos} todos<span className="px-3">•</span>
            Active: {totalActivetodos}
            <span className="px-3">•</span>
            Completed: {totalCompletedtodos}
          </p>
        </div>
      </div>
    </>
  );
};

export default TodoStats;
