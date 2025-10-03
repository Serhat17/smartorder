import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';
import { MenuItem } from '../models/menu-item.model';

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add item to cart', (done) => {
    const menuItem: MenuItem = {
      id: 1,
      name: 'Test Pizza',
      description: 'Test',
      price: 12.99,
      category: 'PIZZA',
      available: true
    };

    service.cart$.subscribe(items => {
      if (items.length > 0) {
        expect(items.length).toBe(1);
        expect(items[0].menuItem.name).toBe('Test Pizza');
        expect(items[0].quantity).toBe(1);
        done();
      }
    });

    service.addToCart(menuItem, 1);
  });

  it('should calculate total correctly', () => {
    const menuItem1: MenuItem = {
      id: 1,
      name: 'Pizza',
      description: 'Test',
      price: 10.00,
      category: 'PIZZA',
      available: true
    };

    const menuItem2: MenuItem = {
      id: 2,
      name: 'Pasta',
      description: 'Test',
      price: 15.00,
      category: 'PASTA',
      available: true
    };

    service.addToCart(menuItem1, 2);
    service.addToCart(menuItem2, 1);

    expect(service.getTotal()).toBe(35.00);
  });

  it('should remove item from cart', (done) => {
    const menuItem: MenuItem = {
      id: 1,
      name: 'Test Pizza',
      description: 'Test',
      price: 12.99,
      category: 'PIZZA',
      available: true
    };

    service.addToCart(menuItem, 1);
    service.removeFromCart(1);

    service.cart$.subscribe(items => {
      expect(items.length).toBe(0);
      done();
    });
  });

  it('should clear cart', (done) => {
    const menuItem: MenuItem = {
      id: 1,
      name: 'Test Pizza',
      description: 'Test',
      price: 12.99,
      category: 'PIZZA',
      available: true
    };

    service.addToCart(menuItem, 2);
    service.clearCart();

    service.cart$.subscribe(items => {
      expect(items.length).toBe(0);
      done();
    });
  });
});
