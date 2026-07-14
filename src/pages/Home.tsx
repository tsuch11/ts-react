// ── Home ──────────────────────────────────────────────────────────────
// Landing page, greets the given name
// แก้ไขได้: heading text, class ต่างๆ

// ── Types ────────────────────────────────────────────────────────────
type Props = {
	name: string;
};

// ── Component ────────────────────────────────────────────────────────
const Home = ({ name }: Props) => {

	// ── Render ─────────────────────────────────────────────────────────
	return (
		<section className="flex flex-col items-center gap-4 p-6">
			<h1 className="text-2xl font-bold text-gray-900">Welcome, {name}!</h1>
			<p className="text-sm text-gray-500">This is the Home page</p>
		</section>
	);
};

export default Home;
