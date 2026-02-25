import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-child-component',
  imports: [],
  templateUrl: './child-component.component.html',
  styleUrl: './child-component.component.scss'
})
export class ChildComponentComponent {
 message = input<string>();
 clear = output<void>();

 onClear() {
  console.log("Clear button clicked in child component");
  this.clear.emit();
 }
}
