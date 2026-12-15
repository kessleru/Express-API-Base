import type { CreateUserInput, User } from "@/api/user/userModel";

export const users: User[] = [
	{
		id: 1,
		name: "Alice",
		email: "alice@example.com",
		age: 42,
		createdAt: new Date(),
		updatedAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days later
	},
	{
		id: 2,
		name: "Robert",
		email: "robert@example.com",
		age: 21,
		createdAt: new Date(),
		updatedAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days later
	},
];

export class UserRepository {
	async findAllAsync(): Promise<User[]> {
		return users;
	}

	async findByIdAsync(id: number): Promise<User | null> {
		return users.find((user) => user.id === id) || null;
  }

  async createAsync(user: CreateUserInput): Promise<User> {
    const newUser = { ...user, id: Math.max(0, ...users.map((u) => u.id)) + 1, createdAt: new Date(), updatedAt: new Date() };
    users.push(newUser);
    return newUser;
  }

  async findByEmailAsync(email: string): Promise<User | null> {
    return users.find((user) => user.email === email) || null;
  }
}
