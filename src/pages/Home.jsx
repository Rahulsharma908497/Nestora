import Navbar from "../component/layout/Navbar";
import Hero from "../component/home/Hero";
import InvestorDashboard from "../component/home/InvestorDashboard";

const Home = () => {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      <Hero />
      {/* <InvestorDashboard /> */}
    </div>
  );
};

export default Home;