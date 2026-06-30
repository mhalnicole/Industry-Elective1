import React from 'react';
import { useContext } from 'react';
import { useState } from 'react';
import TodoProvider from './TodoContext';
import { TodoContext } from './TodoContext';
import './App.css';

function TodoApp() {
    const { state, dispatch } = useContext(TodoContext);
    const [input, setInput] = useState("");

    const addTodo = () => {
        if (input === "") {
            alert("Please enter a task!");
            return;
        }
        dispatch({ type: 'ADD_TODO', payload: input });
        setInput("");
    }

    const toggleTodo = (id) => {
        dispatch({ type: 'TOGGLE_TODO', payload: id });
    }

    const deleteTodo = (id) => {
        dispatch({ type: 'DELETE_TODO', payload: id });
    }

    return (
        <div className="todo-container">

            <div className="todo-header">
                <h1>MY TODO LIST</h1>
                <p>Stay organized!</p>
            </div>

            <div className="todo-content">

                <div className="todo-input-box">
                    <h3>Add New Task</h3>
                    <input
                        id="txtTodo"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Enter your task here..."
                    />
                    <button className="add-btn" onClick={() => addTodo()}>
                        ADD
                    </button>
                </div>

                <div className="todo-list-box">
                    <h3>Tasks: {state.todos.length}</h3>

                    {state.todos.length === 0 &&
                        <p className="empty-text">No tasks yet. Add one above!</p>
                    }

                    {state.todos.map((todo) => (
                        <div key={todo.id} className={todo.completed ? "todo-item completed" : "todo-item"}>
                            <span className={todo.completed ? "todo-text completed" : "todo-text"}>
                                {todo.text}
                            </span>

                            <div>
                                <button
                                    className={todo.completed ? "undo-btn" : "done-btn"}
                                    onClick={() => toggleTodo(todo.id)}>
                                    {todo.completed ? "Undo" : "Done"}
                                </button>
                                <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

function App() {
    return (
        <TodoProvider>
            <TodoApp />
        </TodoProvider>
    );
}

export default App;