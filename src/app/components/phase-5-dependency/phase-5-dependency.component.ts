import { Component, inject } from '@angular/core';
import { LoggerService } from '../../service/logged.service';
import { HttpsService } from '../../service/https.service';

@Component({
  selector: 'app-phase-5-dependency',
  imports: [],
  templateUrl: './phase-5-dependency.component.html',
  styleUrl: './phase-5-dependency.component.scss'
})
export class Phase5DependencyComponent {
  private logger = inject(LoggerService);
  private https = inject(HttpsService);
  log() {
    this.logger.log('These service made for the checking the dependency injection in the angular');
  }
  apiCalling(){
    console.log("clcik")
    this.https.get('https://dummyjson.com/products').subscribe((response) => {
      console.log(response);
    });
  }
}
