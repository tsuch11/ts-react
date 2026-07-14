// ── UsersList ─────────────────────────────────────────────────────────
// Renders the mock users array as a list
// แก้ไขได้: class ต่างๆ

import type { User } from '../types/user';
import { users } from '../data/users';

// ── Component ────────────────────────────────────────────────────────
const UsersList = () => {

	// ── Render ─────────────────────────────────────────────────────────
	return (
		<section className="flex flex-col items-center gap-4 p-6">
			<h1 className="text-2xl font-bold text-gray-900">Users</h1>
			<ul className="flex w-full max-w-sm flex-col gap-2">
				{users.map((user: User) => (
					<li
						key={user.id}
						className="flex flex-col rounded-lg border border-gray-200 bg-white px-4 py-2"
					>
						<span className="font-medium text-gray-900">{user.name}</span>
						<span className="text-sm text-gray-500">{user.email}</span>
					</li>
				))}
			</ul>
		</section>
	);
};

export default UsersList;
