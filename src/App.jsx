import { useApp } from "./context";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Home from "./components/Home";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import MusicPlayer from "./components/MusicPlayer";
const views = { home: Home, projects: Projects, contact: Contact };
export default function App() {
  const { view } = useApp();
  const View = views[view];
  return (<><Navbar /><main><View /></main><Footer /><Cart /><MusicPlayer /></>);
}
