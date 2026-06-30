import React from 'react';
import { createContext, useReducer } from 'react';

export const TodoContext = createContext();

const initialState = {
    todos: []
};

function todoReducer(state, action) {
    if (action.type === 'ADD_TODO') {
        return {
            todos: [...state.todos, { id: Date.now(), text: action.payload, completed: false }]
        };
    }
    if (action.type === 'TOGGLE_TODO') {
        return {
            todos: state.todos.map((todo) =>
                todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
            )
        };
    }
    if (action.type === 'DELETE_TODO') {
        return {
            todos: state.todos.filter((todo) => todo.id !== action.payload)
        };
    }
    return state;
}

function TodoProvider({ children }) {
    const [state, dispatch] = useReducer(todoReducer, initialState);

    return (
        <TodoContext.Provider value={{ state, dispatch }}>
            {children}
        </TodoContext.Provider>
    );
}

export default TodoProvider;