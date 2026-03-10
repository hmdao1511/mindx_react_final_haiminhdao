
import { Checkbox, Input, Button } from 'antd';
import { useState } from "react";
import './styles.css'

const ActiveSection = ({ todos, setTodos, tickTodo }) => {

    const activeTodos = todos.filter(todo => todo.isActive)

    const [inputValue, setInputValue] = useState('')

    function handleInputChange(event) {
        let value = event.target.value
        setInputValue(value)
    }

    function addTodo() {
        if (inputValue.trim() === '') {
            return
        }

        let newTodo = {
            id: Date.now(),
            description: inputValue,
            isActive: true
        }

        setTodos([...todos, newTodo])
        setInputValue('')
    }
    return (
        <>
            <div className="active-todo-section">
                <div className="form-section">
                    <Input 
                        className="input-field"
                        placeholder="Add a todo..."
                        value={inputValue}
                        onChange={handleInputChange}
                        onPressEnter={addTodo}> 
                        

                    </Input>
                    <Button 
                        type="primary"
                        onClick={addTodo}>
                        Add
                    </Button>
                </div>

                <div className="todo-list">
                    {
                        activeTodos.map(todo => {
                            return (
                                <div key={todo.id} className="todo-item">
                                    <Checkbox
                                        checked={!todo.isActive}
                                        onChange={() => tickTodo(todo.id)}
                                    >
                                        
                                    </Checkbox>
                                    <span style={{ textDecoration: 'none' }}>
                                        {todo.description}
                                    </span>
                                </div>
                            )
                        })
                    }
                </div>
                
                
            </div>
        </>
    )
}

export default ActiveSection;