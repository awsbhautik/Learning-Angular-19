import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Phase2SignalsComponent } from './phase-2-signals.component';

describe('Phase2SignalsComponent', () => {
  let component: Phase2SignalsComponent;
  let fixture: ComponentFixture<Phase2SignalsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Phase2SignalsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Phase2SignalsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
