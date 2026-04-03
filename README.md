# Z-Finance Dashboard

A premium, interactive finance dashboard built with React, TypeScript, and Vanilla CSS. This project demonstrates state-of-the-art UI/UX design, robust state management, and role-based access control (RBAC).

## 🚀 Key Features

- **Dashboard Overview**: Interactive summary cards for Balance, Income, and Expenses.
- **Visualizations**: 
  - **Balance Trend**: Area chart showing income vs. expenses over time.
  - **Spending Breakdown**: Donut chart displaying expenses by category.
- **Transactions Management**: 
  - Filter by type (Income/Expense).
  - Real-time search by description or category.
  - Admin-only Add/Delete functionality.
- **Role-Based UI**:
  - **Admin**: Full access to add, edit, and delete transactions.
  - **Viewer**: Read-only access with restricted UI elements.
- **Insights Engine**: Automated financial observations (Savings rate, top category, etc.).
- **Premium UX**:
  - **Glassmorphism**: Modern frosted-glass aesthetic.
  - **Dark/Light Mode**: Seamless theme switching.
  - **Animations**: Smooth transitions using Framer Motion.
  - **Persistence**: Data persists in LocalStorage.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://reactjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: Vanilla CSS (Custom Design System with CSS Variables)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Build Tool**: [Vite](https://vitejs.dev/)

## 📦 Setup Instructions

1. **Clone the repository** (or navigate to the project directory).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```
4. **Build for production**:
   ```bash
   npm run build
   ```

## 🧠 Approach & Design Decisions

- **State Management**: Used React Context API for global state (Transactions, Role, Theme) to keep it simple yet effective for this scale.
- **Styling Strategy**: Opted for Vanilla CSS over Tailwind to showcase deep CSS knowledge, specifically in creating complex glassmorphism effects and custom spacing systems tailored for a premium feel.
- **RBAC Implementation**: Simulated roles using a global `role` state that conditonally renders UI components and restricts logic in the `FinanceContext`.
- **Data Handling**: Implemented a mock data layer with LocalStorage persistence to ensure the app feels "alive" across refreshes.

---
Built with ❤️ for the Finance Dashboard Assignment.
