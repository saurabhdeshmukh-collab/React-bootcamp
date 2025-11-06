const TodoItem = ({todo, ontoggle, onDelete}) => { 
    return (
        <div >   
        <input type = "checkbox" checked = {todo.completed} onChange={() => ontoggle(todo.id)} />
        <span className={todo.completed ? 'completed' : ''}>{todo.text}</span>
              <button onClick={() => onDelete(todo.id)}>Delete</button>
        
        
        </div>
    );

};
export default TodoItem;