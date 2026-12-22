import { TestBed } from '@angular/core/testing';
import { DateTime } from 'luxon';

import { OTestingUtils } from '../shared/testing/o-testing-utils';
import { LuxonService } from './luxon.service';

describe('LuxonService', () => {
  let service: LuxonService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        ...OTestingUtils.getCommonTestingModuleConfig().imports
      ],
      providers: [
        LuxonService,
        ...OTestingUtils.getCommonTestingModuleConfig().providers
      ]
    });
    service = TestBed.inject(LuxonService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('parseDate', () => {
    const millis = DateTime.fromISO('2024-03-15T10:20:30').toMillis();

    it('should return an empty string for empty values instead of throwing', () => {
      [null, undefined, '', '   '].forEach(value => {
        expect(() => service.parseDate(value, 'yyyy-MM-dd', 'en')).not.toThrow();
        expect(service.parseDate(value, 'yyyy-MM-dd', 'en')).toBe('');
      });
    });

    it('should return an empty string for unsupported value types', () => {
      [{}, [], true].forEach(value => {
        expect(service.parseDate(value, 'yyyy-MM-dd', 'en')).toBe('');
      });
    });

    it('should return an empty string for unparseable strings', () => {
      expect(service.parseDate('not a date', 'yyyy-MM-dd', 'en')).toBe('');
    });

    it('should format timestamps', () => {
      expect(service.parseDate(millis, 'yyyy-MM-dd HH:mm', 'en')).toBe('2024-03-15 10:20');
    });

    it('should format Date instances', () => {
      expect(service.parseDate(new Date(millis), 'yyyy-MM-dd HH:mm', 'en')).toBe('2024-03-15 10:20');
    });

    it('should format Luxon DateTime instances', () => {
      expect(service.parseDate(DateTime.fromMillis(millis), 'yyyy-MM-dd HH:mm', 'en')).toBe('2024-03-15 10:20');
    });

    it('should parse strings in the supported formats', () => {
      expect(service.parseDate('2024-03-15', 'dd/MM/yyyy', 'en')).toBe('15/03/2024');
      expect(service.parseDate('2024-03-15T10:20:30.0', 'dd/MM/yyyy HH:mm', 'en')).toBe('15/03/2024 10:20');
    });

    it('should fall back to ISO parsing', () => {
      expect(service.parseDate('2024-03-15T10:20', 'dd/MM/yyyy HH:mm', 'en')).toBe('15/03/2024 10:20');
    });

    it('should use the default format when none is given', () => {
      expect(service.parseDate(millis, undefined, 'en')).toBe(DateTime.fromMillis(millis, { locale: 'en' }).toFormat(LuxonService.defaultFormat));
    });
  });
});
