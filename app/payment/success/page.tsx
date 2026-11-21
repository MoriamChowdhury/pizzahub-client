import PaymentSuccess from "@/components/payment/PaymentSuccess";

// Server e session check nai. PaymentSuccess nijer API call e
// (/api/payments/status) Express server token + vendor role verify kore.
export default function PaymentSuccessPage() {
  return <PaymentSuccess />;
}