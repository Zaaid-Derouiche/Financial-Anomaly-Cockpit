import { Component } from '@angular/core';

interface NavItem {
  label: string;
  icon: string;
  active?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.html',
})
export class Sidebar {
  readonly mainMenu: NavItem[] = [
    { label: 'Anomalies', icon: 'pi-exclamation-circle', active: true },
    { label: 'Tableau de bord', icon: 'pi-th-large' },
    { label: 'Rapports', icon: 'pi-chart-bar' },
  ];

  readonly secondaryMenu: NavItem[] = [
    { label: 'Paramètres', icon: 'pi-cog' },
    { label: "Centre d'aide", icon: 'pi-question-circle' },
  ];
}
