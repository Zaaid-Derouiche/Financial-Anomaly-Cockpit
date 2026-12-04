import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/layout/header/header';
import { Sidebar } from './core/layout/sidebar/sidebar';
import { AnomalyDashboard } from './features/anomalies/pages/anomaly-dashboard/anomaly-dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Sidebar, AnomalyDashboard],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
