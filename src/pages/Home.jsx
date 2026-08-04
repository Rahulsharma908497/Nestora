import Navbar from "../component/layout/Navbar";
import Hero from "../component/home/Hero";
import ImageBackground from "../component/home/ImageBackground";

const Home = () => {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      <ImageBackground />
      <Hero />
    </div>
  );
};

export default Home;