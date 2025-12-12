import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmplTrainings } from './empl-trainings';

describe('EmplTrainings', () => {
  let component: EmplTrainings;
  let fixture: ComponentFixture<EmplTrainings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmplTrainings]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmplTrainings);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
