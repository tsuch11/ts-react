// ── AppRouter ─────────────────────────────────────────────────────────
// Top-level route config
// แก้ไขได้: path ต่างๆ, name ที่ส่งเข้า Home

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import UsersList from '../pages/UsersList';

const AppRouter = () => {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home name="Kanyarat" />} />
				<Route path="/users" element={<UsersList />} />
			</Routes>
		</BrowserRouter>
	);
};

export default AppRouter;
