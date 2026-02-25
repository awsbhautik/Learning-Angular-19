import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Phase4SignalBaseComponent } from './phase-4-signal-base.component';

describe('Phase4SignalBaseComponent', () => {
  let component: Phase4SignalBaseComponent;
  let fixture: ComponentFixture<Phase4SignalBaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Phase4SignalBaseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Phase4SignalBaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
