"use client";

import Button from "../atoms/Button";

export default function Navbar() {
  return (
    <nav>
      <h2 className="brand-name">NEXORA<span>.</span></h2>

      <div>
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
      </div>

      <Button onClick={() => {
        document.getElementById("pricing")?.scrollIntoView({
          behavior: "smooth"
        });
      }}>
        Get Started
      </Button>
    </nav>
  );
}
