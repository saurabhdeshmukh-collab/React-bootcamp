import TodoItem  from "./TodoItem";

const TodoList = ({todos, onDelete, onToggle}) => {
    // write if for empty todos
    
    return (
    <div>
        {todos.map((todo) => (
            <TodoItem key = {todo.id} todo = {todo} onToggle={onToggle} onDelete={onDelete}/>
        ))}
            </div>
    
);
};

export default TodoList;