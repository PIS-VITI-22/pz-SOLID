import { AccessControlSystem, PhysicalMember, VirtualMember } from '../src/refactored/fitnessClub';
import { BasicPlan, DigitalPlan } from '../src/refactored/services';
import { IVisitRepository, INotificationService } from '../src/interfaces';

describe('AccessControlSystem (SOLID)', () => {
    let mockRepo: IVisitRepository;
    let mockNotifier: INotificationService;
    let acs: AccessControlSystem;

    beforeEach(() => {
        mockRepo = { recordVisit: jest.fn() };
        mockNotifier = { sendNotification: jest.fn() };
        acs = new AccessControlSystem(mockRepo, mockNotifier);
    });

    it('should grant access to a physical basic member', () => {
        const plan = new BasicPlan();
        const member = new PhysicalMember('M-001', 'user1@test.com', plan);

        acs.registerActivity(member);

        expect(mockRepo.recordVisit).toHaveBeenCalledWith('M-001');
        expect(mockNotifier.sendNotification).toHaveBeenCalledWith(
            'user1@test.com',
            expect.stringContaining('Working out in Gym Area')
        );
        expect(member.enterFacility()).toBe('Turnstile unlocked.');
    });

    it('should process virtual members without breaking LSP', () => {
        const plan = new DigitalPlan();
        const member = new VirtualMember('V-099', 'user2@test.com', plan);

        // Раніше це викликало б виняток в анти-патерні. Тепер обробляється коректно.
        expect(() => acs.registerActivity(member)).not.toThrow();

        expect(mockRepo.recordVisit).toHaveBeenCalledWith('V-099');
        expect(mockNotifier.sendNotification).toHaveBeenCalledWith(
            'user2@test.com',
            expect.stringContaining('Browsing Online Platform')
        );
        expect(member.streamWorkouts()).toBe('Video stream started.');
    });
});