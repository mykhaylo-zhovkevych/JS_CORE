import { DatePipe } from '@angular/common';
import { Component, inject, model } from '@angular/core';
import { NotificationsService } from '../../../pages/services/notification';
import { Constants } from '../../constants';
import { Notification } from '../../types/notification.type';

@Component({
  selector: 'app-notifications-dialog',
  imports: [DatePipe],
  templateUrl: './notifications-dialog.html',
  styleUrl: './notifications-dialog.css',
})
export class NotificationsDialog {
  private readonly notificationsService = inject(NotificationsService);

  protected readonly constants = inject(Constants);

  protected readonly notifications = this.notificationsService.notifications;
  protected readonly unrequestedNotifications = this.notificationsService.unrequestedNotifications;

  public readonly open = model(false);

  protected markAsApproved(notification: Notification): void {
    this.notificationsService.markAsApproved(notification);
  }

  protected markAllAsApproved(): void {
    this.notificationsService.markAllAsApproved();
  }

  protected addRandomNotification(): void {
    this.notificationsService.addRandomNotification();
  }
}
