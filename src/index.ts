import { EmailSender, OrderProcessor } from "./refactored/dip";

const processor = new OrderProcessor(new EmailSender());
processor.process(1000);
