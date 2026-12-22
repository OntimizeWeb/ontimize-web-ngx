import { inject, Injectable } from '@angular/core';
import { DateTime } from 'luxon';

import { AppConfig } from '../config/app-config';
import { Config } from '../types/config.type';

@Injectable({
  providedIn: 'root'
})
export class LuxonService {

  // HTML5 input date: yyyy-MM-dd // locale ES-es: dd-MM-yyyy // locale EN-en: MM-dd-yyyy // ISO 8601:
  // yyyy-MM-dd'T'HH:mm:ss.S // UTC: yyyy-MM-dd HH:mm:ssZZ
  // Note: the legacy MomentService formats used 'hh' (12h, no meridiem) here, which is
  // ambiguous without an 'a'/'A' token — corrected to 'HH' (24h) for these Luxon formats.
  static readonly DATE_FORMATS = ['yyyy-MM-dd', 'dd-MM-yyyy', 'MM-dd-yyyy', 'yyyy-MM-dd\'T\'HH:mm:ss.S', 'yyyy-MM-dd\'T\'HH:mm:ss.SSSZZ', 'yyyy-MM-dd HH:mm:ssZZ'];
  static readonly defaultFormat: string = 'D';
  private _locale: string = '';
  private readonly _config: Config;

  constructor() {
    this._config = inject(AppConfig).getConfiguration();
    this.load(this._config.locale ?? '');
  }

  load(locale: string) {
    this._locale = locale;
  }

  parseDate(value: any, format?: string, locale?: string): any {
    const date = this.toDateTime(value, locale || this._locale);
    return date?.isValid ? date.toFormat(format || LuxonService.defaultFormat) : '';
  }

  /**
   * Converts a timestamp, `Date`, Luxon `DateTime` or date string into a `DateTime`.
   * Returns `null` for empty values and unsupported types.
   */
  private toDateTime(value: any, locale: string): DateTime | null {
    if (typeof value === 'number') {
      return DateTime.fromMillis(value, { locale });
    }
    if (value instanceof Date || DateTime.isDateTime(value)) {
      const date = value instanceof Date ? DateTime.fromJSDate(value) : value;
      return locale ? date.setLocale(locale) : date;
    }
    if (typeof value === 'string' && value.trim().length > 0) {
      return this.parseString(value, locale);
    }
    return null;
  }

  /**
   * Parses a date string with the first matching format of `DATE_FORMATS`, falling back to ISO 8601.
   */
  private parseString(value: string, locale: string): DateTime {
    for (const candidate of LuxonService.DATE_FORMATS) {
      const parsed = DateTime.fromFormat(value, candidate, { locale });
      if (parsed.isValid) {
        return parsed;
      }
    }
    return DateTime.fromISO(value, { locale });
  }

  getLocale() {
    return this._locale;
  }

}
