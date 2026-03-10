import React from 'react';
import { useState } from 'react'
import { Tabs } from 'antd';
import AllTodoSection from '../subsections/AllTodoSection';
import ActiveSection from '../subsections/ActiveSection';
import CompletedSection from '../subsections/CompletedSection';

const TodoTab = () => {
    const [todos, setTodos] = useState([])

    function tickTodo(id) {
        const updatedTodos = todos.map(todo => {
            if (todo.id === id) {
                return { ...todo, isActive: !todo.isActive }
            }
            return todo
        })

        setTodos(updatedTodos)
    }


    const tabItems = [
        {
            key: '1',
            label: 'All',
            children: <AllTodoSection 
                todos={todos}
                setTodos={setTodos}
                tickTodo={tickTodo}  />
        },
        {
            key: '2',
            label: 'Active',
            children: <ActiveSection
                todos={todos}
                setTodos={setTodos}
                tickTodo={tickTodo} />
        },
        {
            key: '3',
            label: 'Completed',
            children: <CompletedSection
                todos={todos}
                setTodos={setTodos}
                tickTodo={tickTodo} />
        }
    ]


    return (
        <Tabs
            defaultActiveKey="1"
            centered
            items={ tabItems }
        />
    )

}

export default TodoTab;