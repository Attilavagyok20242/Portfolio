import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { Skill } from '../../models/portfolio.model';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent implements OnInit {
  skills: Skill[] = [];
  activeFilter = 'all';

  categories = [
    { key: 'all', label: 'Mind' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'backend', label: 'Backend' },
    { key: 'tools', label: 'Eszközök' }
  ];

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit(): void {
    this.portfolioService.getPortfolioData().subscribe({
      next: (data) => {
        this.skills = data.skills;
      }
    });
  }

  get filteredSkills(): Skill[] {
    if (this.activeFilter === 'all') {
      return this.skills;
    }
    return this.skills.filter(s => s.category === this.activeFilter);
  }

  setFilter(key: string): void {
    this.activeFilter = key;
  }

  getSkillIcon(icon: string): string {
    const icons: Record<string, string> = {
      react: '⚛️',
      angular: '🅰️',
      typescript: '🔷',
      html: '🌐',
      javascript: '⚡',
      nodejs: '🟢',
      express: '🚂',
      git: '🔀',
      database: '🗄️',
      testing: '🧪'
    };
    return icons[icon] || '💻';
  }
}
