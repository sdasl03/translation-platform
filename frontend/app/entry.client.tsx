import { startTransition, StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";

async function main() {
    startTransition(() => {
        hydrateRoot(
            document,
            <StrictMode>
                <HydratedRouter />
            </StrictMode>
        );
    });
}

try {
    await main();
}
catch (error) {
    console.error("Error during hydration:", error);
    // Optionally, you could render a fallback UI here
}