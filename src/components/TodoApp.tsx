// ── TodoApp ───────────────────────────────────────────────────────────
// Add/remove todos via a controlled form input
// แก้ไขได้: placeholder, label ปุ่ม, class ต่างๆ

import { useState, type ChangeEvent, type FormEvent } from 'react';

// ── Types ────────────────────────────────────────────────────────────
type Todo = {
	id: string;
	text: string;
};

// ── Component ────────────────────────────────────────────────────────
const TodoApp = () => {

	// ── Hooks ──────────────────────────────────────────────────────────
	const [todos, setTodos] = useState<Todo[]>([]);
	const [input, setInput] = useState<string>('');

	// ── Handlers ───────────────────────────────────────────────────────
	const handleChange = (e: ChangeEvent<HTMLInputElement>) => setInput(e.target.value);

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		const text = input.trim();
		const isEmpty = text === '';

		if (isEmpty) return;

		setTodos((prev) => [...prev, { id: crypto.randomUUID(), text }]);
		setInput('');
	};

	const handleDelete = (id: string) => setTodos((prev) => prev.filter((todo) => todo.id !== id));

	// ── Render ─────────────────────────────────────────────────────────
	const isEmpty = todos.length === 0;

	return (
		<section className="flex flex-col items-center gap-6 p-6">
			<h1 className="text-2xl font-bold text-gray-900">Todo List</h1>
			<form className="flex gap-2" onSubmit={handleSubmit}>
				<input
					type="text"
					value={input}
					onChange={handleChange}
					placeholder="Add a todo"
					className="px-3 py-2 rounded-lg border border-gray-300"
				/>
				<button
					type="submit"
					className="px-4 py-2 rounded-lg bg-blue-600 text-white transition-colors duration-150 hover:bg-blue-700"
				>
					Add
				</button>
			</form>
			{isEmpty ? (
				<p className="text-sm text-gray-400">No todos yet</p>
			) : (
				<ul className="flex w-full max-w-sm flex-col gap-2">
					{todos.map((todo) => (
						<li
							key={todo.id}
							className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-2"
						>
							<span>{todo.text}</span>
							<button
								type="button"
								onClick={() => handleDelete(todo.id)}
								className="text-sm text-red-500 hover:text-red-700"
							>
								Delete
							</button>
						</li>
					))}
				</ul>
			)}
		</section>
	);
};

export default TodoApp;
