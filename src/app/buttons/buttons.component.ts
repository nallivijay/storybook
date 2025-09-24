import { Component, Input } from '@angular/core';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KENDO_BUTTONS } from '@progress/kendo-angular-buttons';
@Component({
  selector: 'app-buttons',
  imports: [CommonModule,KENDO_BUTTONS],
  templateUrl: './buttons.component.html',
  styleUrl: './buttons.component.scss'
})
export class ButtonsComponent {
 @Input() label: string = '';
 @Input() size: 'small' | 'medium' | 'large' = 'medium';
}
