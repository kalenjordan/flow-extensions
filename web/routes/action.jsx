import {
  BlockStack,
  Card,
  Layout,
  Page,
  Text,
} from "@shopify/polaris";
import { useEffect, useState } from "react";
import { useAppBridge } from "@shopify/app-bridge-react";

export default function ActionConfiguration() {
  const app = useAppBridge();
  const [stepReference, setStepReference] = useState(null);
  const [properties, setProperties] = useState(null);

  useEffect(() => {
    // Register for the Custom Configuration Page's intent
    if (!app) return;

    const cleanup = app.intents.register({
      action: "configure",
      onIntent: (intent) => {
        // Extract step reference and properties from the intent
        const stepRef = intent.type.split("/").pop();
        setStepReference(stepRef);
        setProperties(intent.data);
      }
    });

    return cleanup;
  }, [app]);

  return (
    <Page title="Flow Action Configuration">
      <Layout>
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <Text variant="headingMd" as="h2">
                Configure Abandoned Cart Email
              </Text>
              {stepReference && (
                <Text variant="bodyMd" as="p">
                  Step Reference: {stepReference}
                </Text>
              )}
              {properties && (
                <Text variant="bodyMd" as="p">
                  Current Properties: {JSON.stringify(properties, null, 2)}
                </Text>
              )}
            </BlockStack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
