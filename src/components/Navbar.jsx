import { ConnectButton } from "@rainbow-me/rainbowkit";
import React from "react";

function Navbar() {
  return (
    <div className="navbar">
      <h1 className="logo">📊 Hyperliquid Portfolio Tracker</h1>
      <ConnectButton />
    </div>
  );
}

export default Navbar;
