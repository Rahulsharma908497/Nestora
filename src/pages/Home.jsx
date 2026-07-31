import Navbar from "../component/layout/Navbar";
import Hero from "../component/home/Hero";

const Home = () => {
  return (
    <div className="min-h-screen relative bg-white">
      <Navbar />
       <Hero />
    </div>
  );
};

export default Home;