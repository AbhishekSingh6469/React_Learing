import TodoItem3 from "./TodoItem3";

const TodoItems = ({ todoItems }) => {
  return (
    <>
      <div className="items-container">
        {todoItems.map((item) => (
          <TodoItem3
            // key={index}
            todoDate={item.dueDate}
            todoName={item.name}
          />
        ))}
      </div>
    </>
  );
};

export default TodoItems;

        
       {/* <TodoItem3 todoDate="06/09/2025" todoName="Abhishek"></TodoItem3>
       <TodoItem3 todoDate="07/09/2025" todoName="Abhishek Singh"></TodoItem3>
       <TodoItem3></TodoItem3> */}
      