"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusIcon, Loader2 } from "lucide-react";
import { useState } from "react";

export default function AITodoDialog({ isDialogOpen, setIsDialogOpen, setTodos, todos }: { isDialogOpen: boolean, setIsDialogOpen: (isDialogOpen: boolean) => void, setTodos: (todos: any[]) => void, todos: any[] }) {
    const [newTodoName, setNewTodoName] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const generateTodos = async () => {
        if (!newTodoName.trim()) return;

        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch('/api/generate-todos', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ prompt: newTodoName }),
            });

            if (!response.ok) {
                throw new Error('Failed to generate todos');
            }

            const data = await response.json();
            
            const maxId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) : 0;
            const newTodos = data.todos.map((todo: any, index: number) => ({
                ...todo,
                id: maxId + index + 1
            }));

            setTodos([...todos, ...newTodos]);
            setNewTodoName("");
            setIsDialogOpen(false);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to generate todos');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button variant="outline">
                    Add Todo Using AI
                    <PlusIcon className="ml-2 h-4 w-4" />
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add Todo Using AI</DialogTitle>
                </DialogHeader>
                {/* <DialogDescription> */}
                    <div className="space-y-4">
                        <Input 
                            type="text" 
                            placeholder="Describe your task or project..." 
                            value={newTodoName} 
                            onChange={(e) => setNewTodoName(e.target.value)}
                            disabled={isLoading}
                            onKeyPress={(e) => {
                                if (e.key === 'Enter' && !isLoading) {
                                    generateTodos();
                                }
                            }}
                        />
                        {error && (
                            <p className="text-sm text-red-500">{error}</p>
                        )}
                    </div>
                {/* </DialogDescription> */}
                <DialogFooter>
                    <Button 
                        onClick={generateTodos} 
                        disabled={isLoading || !newTodoName.trim()}
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Generating...
                            </>
                        ) : (
                            'Generate Todos'
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}