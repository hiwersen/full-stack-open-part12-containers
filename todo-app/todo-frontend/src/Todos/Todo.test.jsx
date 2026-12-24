import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Todo from "./Todo";

const text = "Increase the number of tools in my tool belt";
const todo = {
  text,
  done: false,
};

const mocks = vi.hoisted(() => ({
  completeTodo: vi.fn(),
  deleteTodo: vi.fn(),
}));

describe("<Todo />", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    render(
      <Todo
        todo={todo}
        deleteTodo={mocks.deleteTodo}
        completeTodo={mocks.completeTodo}
      />,
    );
  });

  test("renders todo text", () => {
    const textElement = screen.getByText(text);
    expect(textElement).toBeVisible();
  });

  test('"Set as done" btn click calls completeTodo if done is false', async () => {
    const user = userEvent.setup();
    const setAsDoneBtn = screen.getByRole("button", { name: "Set as done" });
    await user.click(setAsDoneBtn);

    expect(mocks.completeTodo).toHaveBeenCalledTimes(1);
  });

  test('"Set as done" btn is not displayed if done is true', async () => {
    const done = { ...todo, done: true };
    cleanup();

    render(
      <Todo
        todo={done}
        deleteTodo={mocks.deleteTodo}
        completeTodo={mocks.completeTodo}
      />,
    );

    const setAsDoneBtn = screen.queryByRole("button", { name: "Set as done" });
    expect(setAsDoneBtn).toBeNull();
  });

  test('"Delete" btn click calls deleteTodo', async () => {
    const user = userEvent.setup();
    const deleteBtn = screen.getByRole("button", { name: "Delete" });
    await user.click(deleteBtn);
    expect(mocks.deleteTodo).toHaveBeenCalledTimes(1);
  });
});
