import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="pt-32 pb-48">
      <Container className="text-center">
        <h1 className="text-6xl md:text-8xl font-bold text-black mb-6">404</h1>
        <h2 className="text-2xl font-bold text-black mb-4">Page Not Found</h2>
        <p className="text-black-600 mb-10 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Button href="/">Back to Home</Button>
      </Container>
    </div>
  );
}
