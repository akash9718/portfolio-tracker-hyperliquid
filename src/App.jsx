import Navbar from "./components/Navbar";
import PortfolioDashboard from "./components/PortfolioDashboard";
import { useUserPortfolio } from "./hooks/useUserPortfolio";
import { useAccount } from "wagmi";


function App() {
  const { address, isConnected } = useAccount();
  const { portfolio, loading } = useUserPortfolio(address);

  return (
    <div className="min-h-screen w-full bg-black text-white p-5">
      <Navbar />
      <div className="w-full mx-auto  px-10 max-w-[90%] pt-6">
        {!isConnected ? (
          <p className="text-center text-gray-400">
            🔗 Please connect your wallet to view your portfolio.
          </p>
        ) : loading ? (
          <p className="text-center">⏳ Loading portfolio...</p>
        ) : (
          <PortfolioDashboard portfolioData={portfolio} />
        )}
      </div>
    </div>
  );
}

export default App;
