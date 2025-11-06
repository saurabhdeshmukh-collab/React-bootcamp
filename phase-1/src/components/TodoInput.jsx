import { useState } from 'react';

const TodoInput = ({ onAdd }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    if (input.trim() === '') {
              console.log('text value was sent empty!');
              alert('Please enter a todo');
      return;
    }

    onAdd(input); 
    setInput(''); 
  };

  return (
    <form onSubmit={handleSubmit} >
      <input 
        type="text"
        placeholder="Enter a todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default TodoInput;