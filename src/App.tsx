import { useState } from 'react'
import './App.css'
import SearchBar from './Components/SearchBar';
import DateTime from './Components/DateTime';
import Price from './Components/Price';
import Category from './Components/Category';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashCan, faWallet } from '@fortawesome/free-solid-svg-icons';

// import SearchBar from './Components/SearchBar'
// import Price from './Components/Price'
// import DateTime from './Components/DateTime'
// import Category from './Components/Category'
// import TotalExpense from './Components/TotalExpense'

function App() {
  const [InputValue, setInputValue] = useState("");
  const [PriceValue, setPriceValue] = useState("");
  const [DateValue, setDateValue] = useState("");
  const [CategoryValue, setCategoryValue] = useState("");
  const [expenses, setExpenses] = useState<
    {
    description: string;
    amount: number;
    date: string;
    category: string;
    }[]
  >([]);
  const[category, setCategory] = useState("");
 

  
  // type Category =
  // | "Food"
  // | "Transport"
  // | "Rent"
  // | "Utilities"
  // | "Internet"
  // | "Phone"
  // | "Groceries"
  // | "Entertainment"
  // | "Health"
  // | "Education"
  // | "Shopping"
  // | "Travel"
  // | "Subscriptions"
  // | "Insurance"
  // | "Savings"
  // | "Miscellaneous";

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
  
  const HandleButton = () => {
  if (!InputValue || !PriceValue) return;

  const newExpense = {
    description: InputValue,
    amount: Number(PriceValue),
    date: DateValue,
    category: CategoryValue,
  };

  setExpenses(prev => [...prev, newExpense]);

  // clear inputs
  setInputValue("");
  setPriceValue("");
  setDateValue("");
  setCategoryValue("");
  };
  const filteredExpenses = 
  category === "" ? expenses : 
  expenses.filter(expense => expense.category === category || expense.category === 'All Categories');
  const values = filteredExpenses.map(expense => expense.amount);
  const Total = values.reduce((acc, curr) => acc + curr, 0);

  const Delete = (indeks:number) => {
    setExpenses(prev => prev.filter((_, i) => i !== indeks))
  }
  return (
    <>
        <h1 className='Title'><FontAwesomeIcon icon={faWallet} className='wallet' /> Expense Tracker</h1>
        <h4 className='Title'>Track your daily expenses with ease</h4>

      <div className="Wrapped">
        <div className="Field">
          <label>Description</label>
          <SearchBar
           inputValue={InputValue}
           setInputValue={setInputValue}
          />
        </div>

        <div className="Field">
          <label>Amount</label>
          <Price
          inputValue={PriceValue}
          setInputValue={setPriceValue}/>
          {/* <input type='number' step="0.01"min={0.01} className="Price" /> */}
        </div>

        <div className="Field">
          <label>Date</label>
          <DateTime           
          inputValue={DateValue}
          setInputValue={setDateValue}/>
        </div>

        <div className="Field">
          <label>Category</label>
          <Category
          inputValue={CategoryValue}
          setInputValue={setCategoryValue}/>
        </div>

        <div className='Field'>
          <button className='Button btn btn-primary' onClick={HandleButton}>Submit</button>
        </div>
      </div>
      <br/>
      <div className='Wrapper2'>
        <div className='Field'>
             <label className='Total'>Total Expenses</label>
             <label className='Money'>${Total}</label>
        </div>
        <div className='Field'>
              <h3 className='Filter'>Filter:       
                <select className='Options'
                onChange={(e) => setCategory(e.target.value)}>
                  <option value="">All Categories</option>
                  {categories.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </h3>
        </div>
      </div>
      <div className="ExpenseList">
        <div className='Namings'>
          <span>Date</span>
          <span>Description</span>
          <span>Category</span>
          <span>Price</span>
          <span>Action</span>
        </div>
        <div className='Line'></div>
        {expenses.length === 0 && (
          <p className="Words">No expenses yet. Add your first expense above!</p>
        )}
        {filteredExpenses.map((exp, index) => (
          <div key={index} className="ExpenseRow">
            <span>{exp.date}</span>
            <span>{exp.description}</span>
            <span>{exp.category}</span>
            <span>${exp.amount.toFixed(2)}</span>
            <span className="Delete" onClick={() => Delete(index)}><FontAwesomeIcon icon={faTrashCan} /></span>
          </div>
        ))}
     </div>

    </>
  )
}

export default App
