import { UserService } from "../src/refactored/UserService";

class MockRepo {
  save(user: any) {}
}

class MockEmail {
  send(user: any) {}
}

test("UserService should process user", () => {
  const service = new UserService(new MockRepo(), new MockEmail());

  expect(() => {
    service.processUser({ name: "Dmytro" });
  }).not.toThrow();
});