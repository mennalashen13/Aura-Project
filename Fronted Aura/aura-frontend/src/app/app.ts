import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { ApiService } from './services/api';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar],
  template: `
    <app-navbar />
    <router-outlet />
  `
})
export class App implements OnInit {
  constructor(private api: ApiService) {}

  // ngOnInit() {
  //   // Wake up the API on app start
  //   this.api.getCategories().subscribe();
  // }
ngOnInit(): void {
  this.api.getCategories().subscribe({
    next: () => console.log('API warmed up'),
    error: (err) => console.log(err)
  });
}
}