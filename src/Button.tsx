type ButtonProps = {
    label: string;
    onClick: () => void;
};

function Button({label, onClick}: ButtonProps) {
 
  return (
    <>
    <button onClick={onClick} className="colorss">{label}</button>
    </>
  )
}

export default Button
