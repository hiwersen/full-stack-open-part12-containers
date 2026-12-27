import { Fragment } from "react";
import Todo from "./Todo";

const TodoList = ({ todos, deleteTodo, completeTodo }) => (
  <>
    {todos.map((todo) => (
      <Fragment key={todo._id}>
        <hr />
        <Todo {...{ todo, deleteTodo, completeTodo }} />
      </Fragment>
    ))}
  </>
);

export default TodoList;
