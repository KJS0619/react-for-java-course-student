interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "danger";
  type?: "button" | "submit";
}

function Button({ children, onClick, variant = "primary", type = "button" }: ButtonProps) {
  return (
    <button type={type} onClick={onClick} className={`btn btn-${variant}`}>
      {children}
    </button>
  );
}

export default Button;
