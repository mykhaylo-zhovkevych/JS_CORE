import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const STORAGE_KEY = 'hrms.permissions';

export type Permission =
  | 'ViewEmployees'
  | 'CreateEmployee'
  | 'EditEmployeeGeneralDetails'
  | 'EditEmployeePrivateDetails'
  | 'DeleteEmployee'
  | 'ApproveTimeOff'
  | 'RequestTimeOff';

@Injectable({providedIn: 'root'})
export class Permissions {

  // SSR: no localStorage on the server, so start empty there
  private readonly granted = signal<Permission[]>(isPlatformBrowser(inject(PLATFORM_ID)) ? load() : []);

  public set(permissions: Permission[]): void {
    this.granted.set(permissions);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(permissions));
  }

  public clear(): void {
    this.granted.set([]);
    localStorage.removeItem(STORAGE_KEY);
  }

  public has(permission: Permission): boolean {
    return this.granted().includes(permission);
  }
}

function load(): Permission[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as Permission[]) : [];
}
