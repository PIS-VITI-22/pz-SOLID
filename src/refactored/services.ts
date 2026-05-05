import { ISystemLogger, ISystemNotifier } from '../interfaces';

// Реалізації DIP (Модулі нижнього рівня)
export class FileLogger implements ISystemLogger {
    writeLog(message: string): void {
        console.log(`[File Log] ${message}`);
    }
}

export class AppPushNotifier implements ISystemNotifier {
    notify(message: string): void {
        console.log(`[Push Notification] ${message}`);
    }
}