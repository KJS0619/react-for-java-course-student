interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "danger";
  type?: "button" | "submit";
  disabled?: boolean;
}

function Button({ children, onClick, variant = "primary", type = "button", disabled }: ButtonProps) {
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`btn btn-${variant}`}>
      {children}
    </button>
  );
}

export default Button;
