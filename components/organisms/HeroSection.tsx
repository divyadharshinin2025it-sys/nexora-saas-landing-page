
"use client";

import { useState } from "react";
import Modal from "../atoms/Modal";
import Button from "../atoms/Button";
import Badge from "../atoms/Badge";

export default function HeroSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="home" className="hero-section">
      <Badge variant="success">✨ Introducing Our Platform</Badge>

      <h1>
  Build Something
  <br />
  <span>Extraordinary.</span>
</h1>

      <p>
        Discover a smarter way to manage your work,
        improve productivity and grow your business.
      </p>

      <div className="hero-actions">
        <Button onClick={() => setIsOpen(true)}>
          Get Started →
        </Button>

        <Button variant="outline" onClick={() => {
          document.getElementById("features")?.scrollIntoView({
            behavior: "smooth"
          });
        }}>
          Explore Features
        </Button>
      </div>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <h2>Welcome!</h2>
        <p>Thanks for exploring our website.</p>
      </Modal>
    </section>
  );
}
