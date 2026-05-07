import { LibraryOrchestrator, Movie, EBook } from '../src/refactored/mediaLibrary';
import { IActivityLogger, IBillingService, IPricingStrategy } from '../src/interfaces';

describe('LibraryOrchestrator (SOLID)', () => {
    let mockLogger: IActivityLogger;
    let mockBilling: IBillingService;
    let orchestrator: LibraryOrchestrator;

    beforeEach(() => {
        // DIP: Ін'єкція залежностей через моки
        mockLogger = { log: jest.fn() };
        mockBilling = { charge: jest.fn().mockReturnValue(true) };
        orchestrator = new LibraryOrchestrator(mockLogger, mockBilling);
    });

    it('should grant access to a Movie and charge correctly', () => {
        const premiumPricing: IPricingStrategy = { getPrice: () => 5 };
        const movie = new Movie('M-01', 'Inception', premiumPricing);

        orchestrator.provideAccess('User-123', movie);

        expect(mockBilling.charge).toHaveBeenCalledWith('User-123', 5);
        expect(mockLogger.log).toHaveBeenCalledWith(expect.stringContaining('Streaming movie: Inception'));

        // Перевірка специфічного інтерфейсу ISP
        expect(movie.setResolution('4K')).toBe('Resolution adjusted to 4K.');
    });

    it('should process an EBook without breaking LSP', () => {
        const standardPricing: IPricingStrategy = { getPrice: () => 2 };
        const book = new EBook('B-01', 'The Martian', standardPricing);

        // Раніше це викликало б винятки через невідповідність типів. Тепер працює поліморфно.
        orchestrator.provideAccess('User-456', book);

        expect(mockBilling.charge).toHaveBeenCalledWith('User-456', 2);
        expect(mockLogger.log).toHaveBeenCalledWith(expect.stringContaining('Opening e-book reader'));

        // Книга має лише метод turnPage()
        expect(book.turnPage()).toBe('Flipped to the next page.');
    });

    it('should deny access if billing fails', () => {
        mockBilling.charge = jest.fn().mockReturnValue(false); // Імітація відхилення оплати

        const paidPricing: IPricingStrategy = { getPrice: () => 10 };
        const movie = new Movie('M-02', 'Dune', paidPricing);

        expect(() => orchestrator.provideAccess('User-789', movie)).toThrow('Payment failed. Access denied.');
        expect(mockLogger.log).not.toHaveBeenCalled(); // Лог не пишеться, якщо доступ заборонено
    });
});