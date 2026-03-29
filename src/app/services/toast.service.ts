import { Injectable, signal } from '@angular/core';
import { Toast, ToastType } from '../models/toast.model';

@Injectable({
    providedIn: 'root'
})
export class ToastService {
    toasts = signal<Toast[]>([]);
    private nextId = 0;

    show(message: string, type: ToastType = 'info'): void {
        const id = this.nextId++;
        this.toasts.update(currentToasts => [...currentToasts, { id, message, type }]);

        setTimeout(() => {
            this.remove(id);
        }, 3000);
    }

    showSuccess(message: string): void {
        this.show(message, 'success');
    }

    showError(message: string): void {
        this.show(message, 'error');
    }

    remove(id: number): void {
        this.toasts.update(currentToasts => currentToasts.filter(t => t.id !== id));
    }
}