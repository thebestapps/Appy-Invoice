import { TestBed } from '@angular/core/testing';

import { CompanyAPIService } from './company-api.service';

describe('CompanyAPIService', () => {
  let service: CompanyAPIService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CompanyAPIService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
