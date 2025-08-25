import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {

  private static api: string;
  static set(property: string, value: string) {
    if (property === 'api') {
      this.api = value;
    }
  }

  static get(property: string): string {
    if (property === 'api') {
      return this.api;
    }
    return '';
  }
}
