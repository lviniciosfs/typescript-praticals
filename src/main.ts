import { Observable } from 'rxjs';

type Notification = {
  id: number;
  type: 'info' | 'warning' | 'error';
  message: string;
};

function stream(notifications: Observable<Notification[]>) {}
