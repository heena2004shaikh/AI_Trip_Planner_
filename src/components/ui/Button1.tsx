interface ButtonProps {
    text: string;
    onClick: () => void;
    className?: string;
  }
  
  const Button = ({ text, onClick, className }: ButtonProps) => {
    return (
      <button
      onClick={onClick}
      className={`w-20 px-4 py-2 rounded-2xl bg-orange-500 text-white ${className}`}
    >
      {text}
    </button>
    );
  };
  
  export default Button;