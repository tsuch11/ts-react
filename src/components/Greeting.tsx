// ── Greeting ──────────────────────────────────────────────────────────
// Greets a user by name and tracks a click count
// แก้ไขได้: label ปุ่ม, class ต่างๆ

import { useState } from 'react';

// ── Types ────────────────────────────────────────────────────────────
type Props = {
	name: string;
};

// ── Component ────────────────────────────────────────────────────────
const Greeting = ({ name }: Props) => {

	// ── Hooks ──────────────────────────────────────────────────────────
	const [count, setCount] = useState<number>(0);

	// ── Handlers ───────────────────────────────────────────────────────
	const handleClick = () => setCount((prev) => prev + 1);

	// ── Render ─────────────────────────────────────────────────────────
	return (
		<section className="flex flex-col items-center gap-4 p-6">
			<h1 className="text-2xl font-bold text-gray-900">Hello, {name}!</h1>
			<p className="text-sm text-gray-500">Clicked {count} times</p>
			<button
				type="button"
				className="px-4 py-2 rounded-lg bg-blue-600 text-white transition-colors duration-150 hover:bg-blue-700"
				onClick={handleClick}
			>
				Click me
			</button>
		</section>
	);
};

export default Greeting;
