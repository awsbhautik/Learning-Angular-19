import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Phase7OptimizationComponent } from './phase-7-optimization.component';

describe('Phase7OptimizationComponent', () => {
  let component: Phase7OptimizationComponent;
  let fixture: ComponentFixture<Phase7OptimizationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Phase7OptimizationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Phase7OptimizationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
