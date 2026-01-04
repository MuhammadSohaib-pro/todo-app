import { useState } from "react";
import "./App.css";
import TodoItem from "./components/TodoItem";
import TodoForm from "./components/TodoForm";
import EmptyTodo from "./components/EmptyTodo";
import TodoStats from "./components/TodoStats";
import TodoFilter from "./components/TodoFilter";

function App() {
  const [text, setText] = useState("");
  const [todos, setTodo] = useState([
    {
      title: "Wake up on time",
      completed: false,
    },
  ]);
  const [filter, setFilter] = useState("all");

  const filteredTodos = todos.filter((todo) => {
    switch (filter) {
      case "active":
        return todo.completed === false;
      case "completed":
        return todo.completed === true;
      default:
        return true;
    }
  });

  const totaltodos = todos.length;
  const totalActivetodos = todos.filter(
    (todo) => todo.completed === false
  ).length;
  const totalCompletedtodos = todos.filter(
    (todo) => todo.completed === true
  ).length;

  const handleChangeFilter = (filterType) => {
    setFilter(filterType);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      const newTodo = {
        title: text,
        completed: false,
      };
      setTodo((prev) => [newTodo, ...prev]);
      setText("");
    }
  };

  const toggleTodo = (index) => {
    const isCompleted = todos[index].completed;
    setTodo((prev) =>
      prev.map((todo, i) =>
        i === index
          ? {
              ...todo,
              completed: !isCompleted,
            }
          : todo
      )
    );
  };

  const updateTodo = (index, newText) => {
    setTodo((prev) =>
      prev.map((todo, i) =>
        i === index
          ? {
              ...todo,
              title: newText,
            }
          : todo
      )
    );
  };

  const deleteTodo = (index) => {
    setTodo((prev) => prev.filter((_, i) => i !== index));
  };
  const handleClearCompleted = () => {
    setTodo((prev) => prev.filter((todo) => todo.completed == false));
  };

  return (
    <div className="layout d-flex justify-content-center align-items-start pt-5">
      <div className="todo todo-content">
        <h1 className="text-center">
          <i className="bi bi-check2-square px-3"></i>Todo Management
        </h1>
        <p className="text-center">
          Stay organized and get things done with our simple todo manager
        </p>
        <TodoForm
          text={text}
          setText={(value) => setText(value)}
          handleFormSubmit={handleFormSubmit}
        />
        <TodoFilter
          filter={filter}
          totaltodos={totaltodos}
          totalActivetodos={totalActivetodos}
          totalCompletedtodos={totalCompletedtodos}
          onFilterChange={(filter) => handleChangeFilter(filter)}
          onClearCompleted={handleClearCompleted}
        />
        <EmptyTodo todos={filteredTodos} filter={filter} />
        {filteredTodos.length > 0 && (
          <>
            {filteredTodos.map((todo, index) => (
              <TodoItem
                todo={todo}
                key={index}
                onToggleTodo={() => toggleTodo(index)}
                onEditing={(newText) => updateTodo(index, newText)}
                onDeleted={() => deleteTodo(index)}
              />
            ))}
            <TodoStats
              totaltodos={totaltodos}
              totalActivetodos={totalActivetodos}
              totalCompletedtodos={totalCompletedtodos}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
