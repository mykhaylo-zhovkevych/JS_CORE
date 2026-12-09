import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Permission } from './permissions';

export type Role = string;
export type RolePermissions = Record<Role, Permission[]>;

@Injectable({
  providedIn: 'root',
})
export class Roles {
  private readonly http = inject(HttpClient);

  public getRoles() {
    return this.http.get<RolePermissions>('/api/roles');
  }
}
