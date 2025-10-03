import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ApiService } from './api.service';
import { MenuItem } from '../models/menu-item.model';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ApiService]
    });
    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch menu items', () => {
    const mockMenuItems: MenuItem[] = [
      {
        id: 1,
        name: 'Test Pizza',
        description: 'Test Description',
        price: 12.99,
        category: 'PIZZA',
        available: true
      }
    ];

    service.getMenuItems().subscribe(items => {
      expect(items.length).toBe(1);
      expect(items[0].name).toBe('Test Pizza');
    });

    const req = httpMock.expectOne('http://localhost:8080/api/menu');
    expect(req.request.method).toBe('GET');
    req.flush(mockMenuItems);
  });

  it('should handle login', () => {
    const mockResponse = {
      token: 'test-token',
      username: 'testuser',
      role: 'WAITER'
    };

    service.login({ username: 'testuser', password: 'password' }).subscribe(response => {
      expect(response.token).toBe('test-token');
      expect(response.role).toBe('WAITER');
    });

    const req = httpMock.expectOne('http://localhost:8080/api/auth/login');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });
});
