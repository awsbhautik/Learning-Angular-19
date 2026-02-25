import { Component, signal } from '@angular/core';
import { ChildComponentComponent } from '../child-component/child-component.component';
import { ParentComponentComponent } from '../parent-component/parent-component.component';

@Component({
  selector: 'app-phase-4-signal-base',
  imports: [ParentComponentComponent],
  templateUrl: './phase-4-signal-base.component.html',
  styleUrl: './phase-4-signal-base.component.scss'
})
export class Phase4SignalBaseComponent {
}
