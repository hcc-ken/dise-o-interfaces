import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

export interface NavItem {
  label: string,
  route: string,
  icon: 'home' | 'calendar' | 'list' | 'user';
}

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-sidebar-navbar',
  styleUrl: './sidebar-navbar.css',
  templateUrl: './sidebar-navbar.html',
})
export class SidebarNavbar {
  actionLabel = input<string>('Button')
  actionClick = output<void>();

  navItems: NavItem[] = [
    { label: 'Inicio', route: '/inicio', icon: 'home'},
    { label: 'Reservas', route: '/reservas', icon: 'calendar'},
    { label: 'Mis Reservas', route: '/mis-reservas', icon: 'list'},
    { label: 'Perfil', route: '/perfil', icon: 'user'}
  ];

  onActionClick(): void {
    this.actionClick.emit(); //Realmente no hace nada nuesto click. Solamente notifica al padre
  }
}
