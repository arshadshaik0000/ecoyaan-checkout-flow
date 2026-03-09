import { CheckoutStep } from "@/types";

const STEPS: { key: CheckoutStep; label: string }[] = [
  { key: "cart", label: "Cart" },
  { key: "address", label: "Address" },
  { key: "payment", label: "Payment" },
  { key: "success", label: "Confirmation" },
];

const STEP_ORDER: CheckoutStep[] = ["cart", "address", "payment", "success"];

function getStepIndex(step: CheckoutStep): number {
  return STEP_ORDER.indexOf(step);
}

interface CheckoutProgressProps {
  currentStep: CheckoutStep;
}

export function CheckoutProgress({ currentStep }: CheckoutProgressProps) {
  const currentIndex = getStepIndex(currentStep);

  return (
    <nav aria-label="Checkout progress" className="w-full">
      <ol className="flex items-center justify-between">
        {STEPS.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <li
              key={step.key}
              className="flex flex-1 items-center"
              aria-current={isCurrent ? "step" : undefined}
            >
              <div className="flex flex-col items-center gap-1.5 w-full">
                <div className="flex items-center w-full">
                  {index > 0 && (
                    <div
                      className={`h-0.5 flex-1 transition-colors duration-300 ${
                        isCompleted ? "bg-emerald-500" : "bg-gray-200"
                      }`}
                    />
                  )}
                  <div
                    className={`
                      flex h-8 w-8 shrink-0 items-center justify-center rounded-full
                      text-xs font-semibold transition-all duration-300
                      ${
                        isCompleted
                          ? "bg-emerald-500 text-white"
                          : isCurrent
                          ? "border-2 border-emerald-500 bg-emerald-50 text-emerald-700"
                          : "border-2 border-gray-200 bg-white text-gray-400"
                      }
                    `}
                  >
                    {isCompleted ? (
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    ) : (
                      index + 1
                    )}
                  </div>
                  {index < STEPS.length - 1 && (
                    <div
                      className={`h-0.5 flex-1 transition-colors duration-300 ${
                        isCompleted ? "bg-emerald-500" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
                <span
                  className={`text-xs font-medium transition-colors duration-300 ${
                    isCompleted || isCurrent ? "text-emerald-700" : "text-gray-400"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
