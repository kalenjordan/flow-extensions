import { useEffect, useState } from "react";
import { useAppBridge } from "@shopify/app-bridge-react";

export default function ActionValidation() {
  const app = useAppBridge();
  const [stepReference, setStepReference] = useState(null);
  const [properties, setProperties] = useState(null);

  useEffect(() => {
    if (!app) return;

    const cleanup = app.intents.register({
      action: "validate",
      onIntent: async (intent) => {
        const stepRef = intent.type.split("/").pop();
        setStepReference(stepRef);
        setProperties(intent.data);

        // Validate the configuration
        const errors = [];

        // Check if template is configured
        if (!intent.data?.checkout_links_template) {
          errors.push({
            message: "Checkout links template is required",
            field: "checkout_links_template"
          });
        }

        // Return validation result
        if (errors.length > 0) {
          intent.resolve({ isValid: false, errors });
        } else {
          intent.resolve({ isValid: true });
        }
      }
    });

    return cleanup;
  }, [app]);

  // No UI needed for validation endpoint
  return null;
}
