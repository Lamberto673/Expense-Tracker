

interface Props {
  inputValue: string;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
}

function DateTime({ inputValue, setInputValue }: Props) {
  return (
    <input
      type="date"
      className="DateTime"
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
    />
  );
}

export default DateTime;
