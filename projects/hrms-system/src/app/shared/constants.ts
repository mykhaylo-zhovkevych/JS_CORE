import { InjectionToken } from '@angular/core';

const CONSTANTS = {
  dateFormat: "dd.MM.yyyy",
};

export const Constants = new InjectionToken<typeof CONSTANTS>('Constants', {
  factory() {
    return CONSTANTS;
  }
});
