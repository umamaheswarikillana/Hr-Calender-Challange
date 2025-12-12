import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HrManagetrainings } from './hr-managetrainings';

describe('HrManagetrainings', () => {
  let component: HrManagetrainings;
  let fixture: ComponentFixture<HrManagetrainings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HrManagetrainings]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HrManagetrainings);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
