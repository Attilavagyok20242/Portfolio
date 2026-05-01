import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { Profile } from '../../models/portfolio.model';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent implements OnInit {
  profile: Profile | null = null;

  private fallbackProfile: Profile = {
    name: 'Hetés Attila',
    title: 'Junior Szoftverfejlesztő',
    bio: 'Másodéves programtervező informatikus hallgató vagyok a Dunaújvárosi Egyetemen. Szoftverfejlesztő és -tesztelő technikusként végeztem a Szily Kálmán Technikumban.',
    avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=HA&backgroundColor=6366f1',
    location: 'Nyáregyháza, Magyarország',
    email: 'hetes.attila@example.com',
    github: 'https://github.com/hetesattila',
    linkedin: 'https://linkedin.com/in/hetesattila'
  };

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit(): void {
    this.portfolioService.getPortfolioData().subscribe({
      next: (data) => {
        this.profile = data.profile;
      },
      error: () => {
        this.profile = this.fallbackProfile;
      }
    });
  }

  scrollToContact(): void {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  scrollToProjects(): void {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
