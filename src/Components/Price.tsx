interface Props {
  inputValue: string;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
}

function Price({ inputValue, setInputValue }: Props) {
  return (
    <input
      className="Price"
      type="number"
      step="0.01"
      min={0.01}
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
    />
  );
}

export default Price;
