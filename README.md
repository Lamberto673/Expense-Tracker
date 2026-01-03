# Expense Tracker

A simple expense tracking web application built with React and TypeScript.  
This app allows users to record daily expenses, filter them by category, and view the total amount spent.
Click the link to give it a try: https://expense-tracker-eight-tawny-43.vercel.app

---

## Overview

The Expense Tracker lets users:
- Add expenses with a description, amount, date, and category
- Filter expenses by category
- View the total expense based on the selected filter
- Delete individual expenses from the list

This project focuses on practical React state management and basic TypeScript usage.

---

## Features

- Add new expenses
- Filter expenses by category
- Automatically calculate total expenses
- Delete expenses
- Clean and simple user interface

---

## Tech Stack

- React
- TypeScript
- Vite
- Bootstrap
- Font Awesome

---

## Getting Started

### Prerequisites
- Node.js (v18 or newer recommended)
- npm

### Installation

1. Clone the repository
2. cd expense-tracker
3. npm install
4. npm run dev
5. http://localhost:5173

## Project Structure
src/
├── Components/
│   ├── SearchBar.tsx
│   ├── Price.tsx
│   ├── DateTime.tsx
│   └── Category.tsx
│
├── App.tsx
├── App.css
└── main.tsx
## Implementation Notes
- Expenses are stored in React state as an array of objects
- Category filtering is handled using derived state
- Total expenses are calculated using map and reduce
- State updates are handled immutably to ensure proper re-rendering

## Possible Improvements
- Edit existing expenses
- Use unique IDs instead of array indexes
- Persist data using localStorage
- Add charts or summaries
- Improve mobile responsiveness and accessibility

### License
This project is licensed under the MIT License.
```bash
git clone https://github.com/your-username/expense-tracker.git
