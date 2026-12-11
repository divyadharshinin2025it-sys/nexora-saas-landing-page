
const features = [
  {
    icon: "⚡",
    title: "Fast Performance",
    description: "Experience smooth and faster workflows with our optimized platform.",
  },
  {
    icon: "🎨",
    title: "Modern Design",
    description: "Enjoy a clean, beautiful and user-friendly interface.",
  },
  {
    icon: "📱",
    title: "Fully Responsive",
    description: "Access your workspace seamlessly across all devices.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="features-section">
      <span className="section-label">OUR FEATURES</span>

      <h2>Everything You Need to Grow</h2>

      <p className="section-description">
        Powerful tools designed to make your everyday work easier.
      </p>

      <div className="features-container">
        {features.map((feature) => (
          <div className="feature-card" key={feature.title}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
