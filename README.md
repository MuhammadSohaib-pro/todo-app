# Todo Management App

A simple and elegant todo application built with React.js to help you stay organized and get things done efficiently.

![Todo App Screenshot](https://raw.githubusercontent.com/MuhammadSohaib-pro/todo-app/main/src/assets/todo.png)

## Features

- ✅ **Add Todos** - Quickly create new tasks
- ✏️ **Edit Todos** - Update existing tasks inline
- ✔️ **Mark Complete** - Check off completed tasks
- 🗑️ **Delete Todos** - Remove tasks you no longer need
- 🔍 **Filter Todos** - View all, active, or completed tasks
- 📊 **Statistics** - Track your progress with real-time stats
- 🧹 **Clear Completed** - Remove all completed tasks at once
- 📱 **Responsive Design** - Works seamlessly on all devices

## Tech Stack

- **React.js** - UI library
- **Bootstrap 5** - CSS framework
- **Bootstrap Icons** - Icon library
- **Vite** - Build tool

## Installation

1. Clone the repository:

```bash
git clone https://github.com/MuhammadSohaib-pro/todo-app.git
cd todo-app
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## Usage

1. **Add a todo**: Type your task in the input field and click "Add Todo" or press Enter
2. **Mark as complete**: Click the checkbox next to any todo
3. **Edit a todo**: Click the pencil icon, make your changes, and click the check mark to save
4. **Delete a todo**: Click the trash icon to remove a task
5. **Filter todos**: Use the "All", "Active", or "Completed" buttons to filter your view
6. **Clear completed**: Click "Clear Completed" to remove all finished tasks

## Project Structure

```
src/
├── components/
│   ├── TodoItem.jsx      # Individual todo item component
│   ├── TodoForm.jsx      # Form for adding new todos
│   ├── TodoFilter.jsx    # Filter buttons and clear completed
│   ├── TodoStats.jsx     # Statistics display
│   └── EmptyTodo.jsx     # Empty state component
├── App.jsx               # Main application component
├── App.css              # Application styles
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## License

This project is open source and available under the MIT License.

## Author

**Muhammad Sohaib**

- GitHub: [@MuhammadSohaib-pro](https://github.com/MuhammadSohaib-pro)

---

Built with ❤️ while learning React.js
