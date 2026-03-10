import { useState } from "react";
import { Input, Button, Checkbox } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import './styles.css'
import { ssrModuleExportsKey } from "vite/module-runner";

const CompletedSection = ({ todos, setTodos, tickTodo }) => {

    const completedTodos = todos.filter(todo => !todo.isActive)

    function deleteTodo(id) {
        const updatedTodos = todos.filter(todo => todo.id !== id);

        setTodos(updatedTodos)
    }

    function deleteAllTodos() {
        setTodos([])
    }


    return (
        <>
            <div className="completed-todo-section">
                
                <div className="todo-list">
                    {
                        completedTodos.map(todo => {
                            return (
                                <div key={todo.id} className="todo-item">
                                    <Checkbox
                                        checked={!todo.isActive}
                                        onChange={() => tickTodo(todo.id)}
                                    >
                                        
                                    </Checkbox>
                                    <span style={{ textDecoration: 'line-through' }}>
                                        {todo.description}
                                    </span>
                                    <Button danger
                                        type="primary" 
                                        icon={<DeleteOutlined />} 
                                        size={'small'}
                                        onClick={() => deleteTodo(todo.id)}/>
                                </div>
                            )
                        })
                    }
                </div>

                {
                    completedTodos.length != 0 ? (
                        <Button danger
                    type="primary" 
                    icon={<DeleteOutlined />} 
                    onClick={deleteAllTodos}>
                        Delete All
                    </Button>
                    ) : <></>
                }
                
                
                
            </div>
        </>
    )
}

export default CompletedSection;