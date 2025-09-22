"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import { useState } from "react";

export default function TodoDialog({ isDialogOpen, setIsDialogOpen, setTodos, todos }: { isDialogOpen: boolean, setIsDialogOpen: (isDialogOpen: boolean) => void, setTodos: (todos: any[]) => void, todos: any[] }) {
    const [newTodoName, setNewTodoName] = useState("");
    return(
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger>
        <Button>Add Todo <PlusIcon/></Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Todo</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            <Input type="text" placeholder="Add Todo" value={newTodoName} onChange={(e) => setNewTodoName(e.target.value)} />
          </DialogDescription>
          <DialogFooter>
            <Button onClick={() => {setIsDialogOpen(false); setTodos([...todos, { id: todos.length + 1, name: newTodoName }])}}>Add</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
}