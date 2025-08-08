import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { listaCursoGuard } from './lista-curso.guard';

describe('listaCursoGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => listaCursoGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
