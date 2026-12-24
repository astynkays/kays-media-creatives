"use client";

import { useEffect } from "react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="pt-32 pb-48">
      <Container className="text-center">
        <h1 className="text-4xl font-bold text-black mb-4">Something went wrong</h1>
        <p className="text-black-600 mb-10 max-w-md mx-auto">
          We apologize for the inconvenience. Please try again or contact us if
          the problem persists.
        </p>
        <div className="flex justify-center gap-4">
          <Button onClick={reset}>Try Again</Button>
          <Button href="/" variant="outline">Go Home</Button>
        </div>
      </Container>
    </div>
  );
}
