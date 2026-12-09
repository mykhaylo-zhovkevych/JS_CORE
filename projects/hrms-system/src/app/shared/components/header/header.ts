import { Component, inject, signal } from '@angular/core';
import { NotificationsService } from '../../../pages/services/notification';
import { NotificationsDialog } from '../notifications-dialog/notifications-dialog';

@Component({
  selector: 'app-header',
  imports: [NotificationsDialog],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private readonly notificationsService = inject(NotificationsService);

  protected readonly unrequestedNotifications = this.notificationsService.unrequestedNotifications;
  protected readonly notificationsOpen = signal(false);
}
