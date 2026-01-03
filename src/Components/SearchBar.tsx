interface Props {
  inputValue: string;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
}

function SearchBar({ inputValue, setInputValue }: Props) {
  return (
    <input
      className="Items"
      placeholder="Enter Your Items"
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
    />
  );
}

export default SearchBar;
