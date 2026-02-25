import { Component, signal } from '@angular/core';
import { ChildComponentComponent } from '../child-component/child-component.component';

@Component({
  selector: 'app-parent-component',
  imports: [ChildComponentComponent],
  templateUrl: './parent-component.component.html',
  styleUrl: './parent-component.component.scss'
})
export class ParentComponentComponent {
  text = signal('');
   clearInput() {
    console.log('Clearing input in parent component');
    this.text.set('');
  } 
}
