import Navbar from './components/Navbar';
import Home from './pages/Home';
import SoftBackdrop from './components/SoftBackdrop';
import Footer from './components/Footer';
import LenisScroll from './components/lenis';
import { Routes, Route } from 'react-router-dom';
import Plans from './pages/Plans';
import Generator from './pages/Generator';
import Result from './pages/Result';
import Community from './pages/Community';
import MyGenerations from './pages/MyGenerations';
import Loading from './pages/Loading';

function App() {
	return (
		<>
			<SoftBackdrop />
			<LenisScroll />
			<Navbar />
			<Routes >

		 		<Route path='/' element={<Home />} />
				<Route path='/plans' element={<Plans />} />
				<Route path='/generator' element={<Generator />} />
				<Route path='/result/:projectId' element={<Result />} />
				<Route path='/community' element={<Community />} />
				<Route path='/my-generations' element={<MyGenerations />} />
				<Route path='/loading' element={<Loading />} />

			</Routes>
			<Footer />
		</>
	);
}
export default App;