import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import DashboardShowcase from "./components/DashboardShowcase";
import Pricing from "./components/Pricing";
import FooterCTA from "./components/FooterCTA";

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-white selection:bg-indigo-500 selection:text-white">
      <Navbar />

      <main className="flex-grow">
        <Hero />
        <Features />
        <DashboardShowcase />
        <Pricing />
      </main>

      <FooterCTA />
    </div>
  );
}

export default App;
