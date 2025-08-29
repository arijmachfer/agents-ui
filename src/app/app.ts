import { Component } from '@angular/core';
import { AgentsListComponent } from './components/agents-list/agents-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AgentsListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
