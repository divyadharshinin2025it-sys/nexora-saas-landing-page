
import Badge from "../atoms/Badge";
import Button from "../atoms/Button";

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for getting started.",
    features: ["Basic Features", "Email Support", "Limited Access"],
  },
  {
    name: "Professional",
    price: "$19",
    period: "/month",
    description: "Everything you need to grow.",
    features: ["All Features", "Priority Support", "Unlimited Access"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$49",
    period: "/month",
    description: "For teams ready to scale.",
    features: ["Advanced Tools", "Dedicated Support", "Team Access"],
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="pricing-section">
      <span className="section-label">SIMPLE PRICING</span>
      <h2>Plans That Grow With You</h2>
      <p className="section-description">
        Choose the right plan for your journey.
      </p>

      <div className="pricing-container">
        {plans.map((plan) => (
          <div
            className={`pricing-card ${plan.popular ? "popular-plan" : ""}`}
            key={plan.name}
          >
            {plan.popular && (
              <Badge variant="success">Most Popular</Badge>
            )}

            <h3>{plan.name}</h3>

            <div className="price">
              {plan.price}
              {plan.period && <span>{plan.period}</span>}
            </div>

            <p>{plan.description}</p>

            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>✓ {feature}</li>
              ))}
            </ul>

            <Button
              variant={plan.popular ? "primary" : "outline"}
              className="pricing-button"
            >
              Get Started
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
}
