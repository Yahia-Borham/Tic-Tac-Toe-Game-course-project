# Tic-Tac-Toe Game

## Project Classification

**Career Path:** Frontend / Game Development  
**Framework & Technology Stack:** React + Vite  
**Project Type:** Interactive Frontend Application

---

## Installation Guide

### Prerequisites

Before running this project, ensure you have the following installed on your system:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** (for version control)

### Dependencies

This project uses the following key dependencies:

- **React** (v19.2.3) - UI library for building interactive components
- **React DOM** (v19.2.3) - Binds React components to the DOM
- **Vite** (v4.4.5) - Next-generation build tool for faster development
- **ESLint** - Code quality and linting
- **gh-pages** - GitHub Pages deployment

### Setup Steps

1. **Clone the Repository**
   ```bash
   git clone https://github.com/Yahia_borham/Tic-Tac-Toe-Game-course-project.git
   cd Tic-Tac-Toe-Game-course-project
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   The application will start on `http://localhost:5173` (or the next available port)

4. **Build for Production**
   ```bash
   npm run build
   ```
   This creates an optimized production build in the `dist/` directory

5. **Deploy to GitHub Pages**
   ```bash
   npm run deploy
   ```

---

## Project Status & Overview

This is a fully functional **Tic-Tac-Toe game application** built as a course project to master React fundamentals and modern frontend development practices. The project demonstrates core React concepts through an interactive gaming experience where two players can compete against each other.

**Status:** Complete and deployable  
**Live Demo:** [GitHub Pages Link](https://Yahia_borham.githup.io/Tic-Tac-Toe-Game-course-project/)

---

## Main Functionality & Structure

### Core Features

- **Two-Player Gameplay:** Players alternate turns placing X and O symbols on a 3x3 grid
- **Winner Detection:** Automatically detects winning combinations across rows, columns, and diagonals
- **Draw Detection:** Identifies when the board is full with no winner
- **Player Management:** Allows players to customize their names before gameplay
- **Game Reset:** Enables players to restart a new game session instantly
- **Move History:** Displays a log of all moves made during the game
- **Game Over Screen:** Shows the final result (winner or draw)

### Project Architecture

```
src/
├── App.jsx                    # Main application component with game logic
├── index.jsx                  # Application entry point
├── index.css                  # Global styling
├── winning-combinations.js    # Win condition definitions
└── Components/
    ├── Player.jsx            # Player profile and name input
    ├── GameBoard.jsx         # Game grid and cell interactions
    ├── Log.jsx               # Move history tracker
    └── GameOver.jsx          # Result display component
```

### State Management

The application uses **React Hooks** (`useState`) to manage:
- **Game Events:** Tracks all player moves with coordinates and symbols
- **Player Names:** Stores custom names for both players
- **Active Player:** Determines whose turn it is
- **Game Board:** Constructs the current board state from events
- **Winner Status:** Evaluates win conditions after each move

### Key Logic Functions

- **`Checkplayer()`** - Determines the current active player
- **`CheckWinner()`** - Validates winning combinations
- **`BoardBuilding()`** - Reconstructs board state from game events
- **`ResetGame()`** - Clears all game state for a new session
- **`SavePlayerName()`** - Updates player name state

---

## Technical Stack & Concepts

### Languages & Frameworks

- **JavaScript (ES6+)** - Modern JavaScript with arrow functions, destructuring, and spread operators
- **React 19** - Component-based UI library with hooks
- **Vite** - Lightning-fast build tool with Hot Module Replacement (HMR)
- **CSS3** - Styling and responsive design

### Core Concepts & Skills Demonstrated

#### React Fundamentals
- **Functional Components** - Pure function-based components
- **React Hooks** - `useState` for state management
- **Component Composition** - Modular, reusable component architecture
- **Props** - Data passing between parent and child components
- **Event Handling** - Click events and user interactions
- **Conditional Rendering** - Dynamic UI based on game state
- **List Rendering** - Displaying move history and board cells

#### State & Data Management
- **State Mutations** - Immutable state updates using spread operators
- **Event-Driven Architecture** - Move logging system
- **Derived State** - Computing board state from events
- **State Reconciliation** - Winner detection algorithm

#### Advanced Patterns
- **Algorithmic Thinking** - Win condition checking with nested loops
- **Separation of Concerns** - Game logic isolated from UI components
- **Component Lifecycle** - Managing state through render cycles
- **UI State Synchronization** - Real-time board updates

#### Build & Development Tools
- **Module Bundling** - Vite's efficient code splitting
- **Development Server** - Fast refresh during development
- **Production Optimization** - Minification and tree-shaking
- **Linting** - Code quality with ESLint
- **Deployment Pipeline** - GitHub Pages automation

#### Software Engineering Practices
- **Version Control** - Git-based project management
- **Code Organization** - Modular file structure
- **Component Reusability** - Shared component logic
- **User Experience** - Interactive feedback and game flow
- **Responsive Design** - Cross-device compatibility

---

## How to Play

1. Enter custom player names for X and O
2. Click on any empty cell to place your symbol
3. Players alternate turns automatically
4. The first player to align three symbols wins
5. If all cells are filled with no winner, it's a draw
6. Click the reset button to start a new game

---

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## License

This project is a course project. Feel free to use and modify for educational purposes.

---

## Author

Created as a React fundamentals learning project.
