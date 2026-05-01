import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TodoService } from './services/todo.service';
import { Todo, FilterCategory, FilterPriority, FilterStatus } from './models/todo.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  todoForm: FormGroup;
  todos: Todo[] = [];
  filterCategory: FilterCategory = 'mind';
  filterPriority: FilterPriority = 'mind';
  filterStatus: FilterStatus = 'mind';
  isFormOpen = false;
  editingId: number | null = null;

  categories: { key: FilterCategory; label: string; icon: string }[] = [
    { key: 'mind', label: 'Mind', icon: '📋' },
    { key: 'munka', label: 'Munka', icon: '💼' },
    { key: 'tanulás', label: 'Tanulás', icon: '📚' },
    { key: 'személyes', label: 'Személyes', icon: '🏠' },
    { key: 'egyéb', label: 'Egyéb', icon: '📌' },
  ];

  priorities: { key: FilterPriority; label: string }[] = [
    { key: 'mind', label: 'Mind' },
    { key: 'magas', label: '🔴 Magas' },
    { key: 'közepes', label: '🟡 Közepes' },
    { key: 'alacsony', label: '🟢 Alacsony' },
  ];

  constructor(private todoService: TodoService, private fb: FormBuilder) {
    this.todoForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      category: ['tanulás', Validators.required],
      priority: ['közepes', Validators.required],
      deadline: ['', Validators.required],
    });
    this.loadTodos();
  }

  get filteredTodos(): Todo[] {
    return this.todos.filter(t => {
      if (this.filterCategory !== 'mind' && t.category !== this.filterCategory) return false;
      if (this.filterPriority !== 'mind' && t.priority !== this.filterPriority) return false;
      if (this.filterStatus === 'aktív' && t.completed) return false;
      if (this.filterStatus === 'kész' && !t.completed) return false;
      return true;
    });
  }

  get stats() { return this.todoService.getStats(); }

  loadTodos(): void { this.todos = this.todoService.getTodos(); }

  toggleForm(): void {
    this.isFormOpen = !this.isFormOpen;
    if (!this.isFormOpen) { this.editingId = null; this.todoForm.reset({ category: 'tanulás', priority: 'közepes' }); }
  }

  onSubmit(): void {
    if (this.todoForm.invalid) { this.todoForm.markAllAsTouched(); return; }
    const val = this.todoForm.value;
    if (this.editingId) {
      this.todoService.updateTodo(this.editingId, val);
    } else {
      this.todoService.addTodo(val);
    }
    this.loadTodos();
    this.toggleForm();
  }

  editTodo(todo: Todo): void {
    this.editingId = todo.id;
    this.todoForm.patchValue({ title: todo.title, category: todo.category, priority: todo.priority, deadline: todo.deadline });
    this.isFormOpen = true;
  }

  deleteTodo(id: number): void { this.todoService.deleteTodo(id); this.loadTodos(); }

  toggleComplete(id: number): void { this.todoService.toggleComplete(id); this.loadTodos(); }

  getPriorityColor(p: string): string {
    return p === 'magas' ? 'var(--priority-high)' : p === 'közepes' ? 'var(--priority-medium)' : 'var(--priority-low)';
  }

  getCategoryIcon(c: string): string {
    const map: Record<string, string> = { munka: '💼', tanulás: '📚', személyes: '🏠', egyéb: '📌' };
    return map[c] || '📌';
  }

  isOverdue(deadline: string): boolean {
    return !!(deadline && new Date(deadline) < new Date() );
  }
}
