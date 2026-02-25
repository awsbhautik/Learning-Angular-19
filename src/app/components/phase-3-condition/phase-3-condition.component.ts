import { Component } from '@angular/core';

@Component({
  selector: 'app-phase-3-condition',
  imports: [],
  templateUrl: './phase-3-condition.component.html',
  styleUrl: './phase-3-condition.component.scss'
})
export class Phase3ConditionComponent {
  display = true;
  displayElseIf = true
  showValue(){
    this.display = true;
  }
  HideValue(){
    this.display =false;
  }
  users = ["Bhautik", "Rohit", "Ms Dhoni", "Bumrah","Virat"];
  performance :any;
    runHeavyCounter() {
    const startTime = performance.now();

    console.log('Heavy process started...');

    for (let i = 1; i <= 1000000000; i++) {
      // heavy synchronous blocking loop
    }

    const endTime = performance.now();
    console.log(`Finished in ${(endTime - startTime).toFixed(2)} ms`);
    this.performance = (endTime - startTime).toFixed(2);
  }
}
