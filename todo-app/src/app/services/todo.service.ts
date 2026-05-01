import { Injectable } from '@angular/core';
import { Todo } from '../models/todo.model';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private storageKey = 'todo_items';
  private todos: Todo[] = [];

  constructor() {
    this.loadFromStorage();
  }

  getTodos(): Todo[] {
    return [...this.todos];
  }

  addTodo(todo: Omit<Todo, 'id' | 'completed' | 'createdAt'>): Todo {
    const newTodo: Todo = {
      ...todo,
      id: Date.now(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    this.todos.unshift(newTodo);
    this.saveToStorage();
    return newTodo;
  }

  updateTodo(id: number, updates: Partial<Todo>): void {
    const index = this.todos.findIndex(t => t.id === id);
    if (index !== -1) {
      this.todos[index] = { ...this.todos[index], ...updates };
      this.saveToStorage();
    }
  }

  deleteTodo(id: number): void {
    this.todos = this.todos.filter(t => t.id !== id);
    this.saveToStorage();
  }

  toggleComplete(id: number): void {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.saveToStorage();
    }
  }

  getStats(): { total: number; completed: number; active: number } {
    return {
      total: this.todos.length,
      completed: this.todos.filter(t => t.completed).length,
      active: this.todos.filter(t => !t.completed).length
    };
  }

  private loadFromStorage(): void {
    const data = localStorage.getItem(this.storageKey);
    if (data) {
      this.todos = JSON.parse(data);
    } else {
      this.todos = [
        { id: 1, title: 'Angular portfólió befejezése', category: 'tanulás', priority: 'magas', deadline: '2026-05-15', completed: false, createdAt: new Date().toISOString() },
        { id: 2, title: 'Adatbázisok vizsgára készülés', category: 'tanulás', priority: 'magas', deadline: '2026-05-20', completed: false, createdAt: new Date().toISOString() },
        { id: 3, title: 'CV frissítése', category: 'munka', priority: 'közepes', deadline: '2026-05-10', completed: true, createdAt: new Date().toISOString() },
        { id: 4, title: 'Bevásárlás', category: 'személyes', priority: 'alacsony', deadline: '2026-05-01', completed: false, createdAt: new Date().toISOString() },
      ];
      this.saveToStorage();
    }
  }

  private saveToStorage(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.todos));
  }
}
