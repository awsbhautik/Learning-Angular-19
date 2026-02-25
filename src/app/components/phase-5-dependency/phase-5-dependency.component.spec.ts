import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Phase5DependencyComponent } from './phase-5-dependency.component';

describe('Phase5DependencyComponent', () => {
  let component: Phase5DependencyComponent;
  let fixture: ComponentFixture<Phase5DependencyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Phase5DependencyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Phase5DependencyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
