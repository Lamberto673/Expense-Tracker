interface Props {
  inputValue: string;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
}

function Category({ inputValue, setInputValue }: Props) {
    const categories = [
        "Food",
        "Transport",
        "Rent",
        "Utilities",
        "Internet",
        "Phone",
        "Groceries",
        "Entertainment",
        "Health",
        "Education",
        "Shopping",
        "Travel",
        "Subscriptions",
        "Insurance",
        "Savings",
        "Miscellaneous",
    ] as const;
  return (
    <select
    className="Category"
    value={inputValue}
    onChange={(e) => setInputValue(e.target.value)}>
        <option value="">Select your category</option>
        {categories.map(c => (
            <option key={c} value={c}>{c}</option>
        ))}
    </select>


    
   
     
    
  );
}

export default Category;
