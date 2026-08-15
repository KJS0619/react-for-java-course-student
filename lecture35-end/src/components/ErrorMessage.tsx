import Button from "@/components/Button";

interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div>
      <p>{message}</p>
      <Button onClick={onRetry}>다시 시도</Button>
    </div>
  );
}

export default ErrorMessage;
