import "./index.css";
import Navigation from "./Components/Navigation";
import Herosection from "./Components/Herosection";
import Featuresection from "./Components/Featuresection";

export default function App() {
  return (
    <div>
      <Navigation />
      <Herosection />
      <Featuresection />
    </div>
  );
}
