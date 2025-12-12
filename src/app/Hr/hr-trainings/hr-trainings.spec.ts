import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HrTrainings } from './hr-trainings';

describe('HrTrainings', () => {
  let component: HrTrainings;
  let fixture: ComponentFixture<HrTrainings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HrTrainings]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HrTrainings);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
