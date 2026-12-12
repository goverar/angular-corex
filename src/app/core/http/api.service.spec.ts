import { TestBed } from '@angular/core/testing';
import { provideTesting } from '../../../testing/test-providers';
import { ApiService } from './api.service';

describe('ApiService', () => {
  it('une baseUrl y path sin duplicar "/"', () => {
    TestBed.configureTestingModule({ providers: provideTesting({ apiUrl: 'http://api.test/' }) });
    const api = TestBed.inject(ApiService);
    expect(api.url('users')).toBe('http://api.test/users');
    expect(api.url('/users/1')).toBe('http://api.test/users/1');
  });
});
