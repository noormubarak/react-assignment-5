````md
# React useState Assignment

A beginner-friendly React.js application built with Vite that demonstrates how to use the **useState** hook for managing state in functional components. The project includes a Counter, a Show/Hide Paragraph feature, and a Theme Switcher to help understand dynamic UI updates in React.

## Description

This project introduces the React **useState** hook, one of the most important hooks used for managing state in functional components. It demonstrates how user interactions can update the application's interface without reloading the page.

The application consists of three tasks:

### Task 1: Counter

A simple counter application that allows users to manage a numeric value using state.

Features:
- Increment button to increase the count
- Decrement button to decrease the count
- Reset button to restore the count to zero

This task demonstrates how state changes update the UI instantly.

### Task 2: Show/Hide Paragraph

A button is used to toggle the visibility of a paragraph.

Features:
- Show the paragraph
- Hide the paragraph
- Update the button text based on the current state

This task demonstrates conditional rendering using React state.

### Task 3: Theme Switcher

A button switches the application between Light Mode and Dark Mode.

Features:
- Toggle between light and dark themes
- Update the page background color
- Update the text color
- Change the button label according to the current theme

This task demonstrates how state can dynamically modify styles and improve user experience.

## Features

- Counter using React useState
- Increment, Decrement, and Reset functionality
- Show/Hide paragraph using conditional rendering
- Light and Dark mode theme switcher
- Responsive and clean user interface
- Built with React and Vite

## Technologies Used

- React.js
- Vite
- JavaScript (ES6)
- JSX
- CSS3

## Learning Objectives

- Understand the React useState hook
- Manage component state effectively
- Handle button click events
- Implement conditional rendering
- Dynamically update styles using state
- Build interactive React applications

## Project Structure

```
src/
├── components/
│   ├── Counter.jsx
│   ├── ToggleParagraph.jsx
│   ├── ThemeSwitcher.jsx
│   ├── Counter.css
│   ├── ToggleParagraph.css
│   └── ThemeSwitcher.css
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/react-usestate-assignment.git
```

Navigate to the project folder:

```bash
cd react-usestate-assignment
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Expected Output

The application displays:

- A Counter with Increment, Decrement, and Reset buttons.
- A button that shows or hides a paragraph using state.
- A Theme Switcher that toggles between Light Mode and Dark Mode while changing the page's background and text colors.

Each feature demonstrates how React's **useState** hook manages and updates component state dynamically.

## Author

Noor Mubarak
````
