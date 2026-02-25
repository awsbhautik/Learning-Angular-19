import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Phase3ConditionComponent } from './phase-3-condition.component';

describe('Phase3ConditionComponent', () => {
  let component: Phase3ConditionComponent;
  let fixture: ComponentFixture<Phase3ConditionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Phase3ConditionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Phase3ConditionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
