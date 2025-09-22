"use client"

import TodoDialog from "@/components/todo-dialog";
import { CheckIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import AITodoDialog from "@/components/ai-todo-dialog";

type Todo = {
  id: number;
  name: string;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isTodoDialogOpen, setIsTodoDialogOpen] = useState(false);
  const [isAIDialogOpen, setIsAIDialogOpen] = useState(false);

  return (
    <div className="flex flex-col gap-4 items-center h-screen pt-10 font-sans mx-auto max-w-2xl px-4">
      <div className="flex flex-row gap-4 w-full justify-between">
        <h3 className="text-2xl font-bold">Todo List</h3>
        <div className="flex flex-row gap-2">
          <TodoDialog isDialogOpen={isTodoDialogOpen} setIsDialogOpen={setIsTodoDialogOpen} setTodos={setTodos} todos={todos}/>
        <AITodoDialog isDialogOpen={isAIDialogOpen} setIsDialogOpen={setIsAIDialogOpen} setTodos={setTodos} todos={todos} />
        </div>
      </div>
      <div className="flex flex-col gap-1 w-full">
      {todos.map((todo) => (
        <div key={todo.id} className="flex flex-row gap-2 w-full justify-between border-1 p-1 rounded-md pl-3 items-center">
         {todo.name}
         <Button variant="outline" size="icon" onClick={() => setTodos(todos.filter((t) => t.id !== todo.id))}><CheckIcon/></Button></div>
      ))}
      </div>
      </div>
  );
}