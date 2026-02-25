import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Phase1StandaloneComponent } from './phase-1-standalone.component';

describe('Phase1StandaloneComponent', () => {
  let component: Phase1StandaloneComponent;
  let fixture: ComponentFixture<Phase1StandaloneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Phase1StandaloneComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Phase1StandaloneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
