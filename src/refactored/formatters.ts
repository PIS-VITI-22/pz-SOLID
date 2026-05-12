import { Order, ReportFormatter } from '../interfaces/order.interfaces';

export class TextReportFormatter implements ReportFormatter {
  public format(order: Order, total: number): string {
    return `Order ${order.id} processed. Total: ${total}`;
  }
}
