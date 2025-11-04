import { Component } from '@angular/core';
import { SvgIconDirective } from '../directives/svg-icon.directive';

@Component({
  selector: 'app-sidebar',
  imports: [SvgIconDirective],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {

}
