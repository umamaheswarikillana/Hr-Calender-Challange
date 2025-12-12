import { TestBed } from '@angular/core/testing';

import { Mockdata } from './mockdata';

describe('Mockdata', () => {
  let service: Mockdata;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Mockdata);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
