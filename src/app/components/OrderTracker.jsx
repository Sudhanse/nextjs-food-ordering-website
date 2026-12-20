"use client";

const steps = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
];

export default function OrderTracker({ status }) {
  const currentStep = steps.indexOf(status);

  if (status === "Cancelled") {
    return (
      <div className="tracking-cancelled">
        Order Cancelled
      </div>
    );
  }

  return (
    <div className="tracking-container">
      <h4>Order Tracking</h4>

      <div className="tracking-steps">
        {steps.map((step, index) => (
          <div
            className={`tracking-step ${
              index <= currentStep ? "completed" : ""
            }`}
            key={step}
          >
            <div className="tracking-circle">
              {index <= currentStep ? "✓" : index + 1}
            </div>

            <p>{step}</p>
          </div>
        ))}
      </div>
    </div>
  );
}