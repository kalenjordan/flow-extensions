import { useAppBridge } from "@shopify/app-bridge-react";
import { useEffect, useState } from "react";
import { Text, Button } from "@shopify/polaris";
import { useSearchParams } from "@remix-run/react";

const Editor = () => {
  const shopify = useAppBridge();
  const [intent, setIntent] = useState();
  const params = useSearchParams();
  const shopifyIntents =
   typeof window !== "undefined" ? shopify.intents : undefined;
  const stepReference = params[0].get("step_reference");
  
  useEffect(() => {
    let cleanup;

    if (shopifyIntents) {
      // This code will only run in the browser
      cleanup = shopifyIntents.register((intent) => {
        setIntent(intent);
      });
    }

    return () => cleanup && cleanup();
  }, [shopifyIntents]);

  return (
    <div>
      <ui-title-bar title="Products">
        <button variant="primary" onClick={() => console.log("hey")}>
          Save
        </button>
      </ui-title-bar>

      <Text variant="headingXl" as={"h1"}>
        Data Received by the Editor (key/value)
      </Text>
      {intent?.data?.properties &&
        Object.entries(intent.data.properties).map((field) => (
          <p key={field[0]}>
            <b>{`${field[0]} (${typeof field[1]}):`}</b>{" "}
            {`${field[1] ? field[1] : "N/A"}`}
          </p>
        ))}

      <div>
        <Button
          primary
          onClick={() => {
            intent?.finish();
          }}
        >
          Go back to Flow
        </Button>
      </div>
    </div>
  );
};

export default Editor;
