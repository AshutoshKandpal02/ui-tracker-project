# UI Tracker Project
A production-grade Project Management UI built using React and TypeScript, designed to demonstrate advanced frontend engineering skills including performance optimization, custom drag-and-drop, and efficient state management.

## 🔥 Key Features
* **Multi-View Interface**
  * Kanban Board (drag & drop)
  * List View with manual virtual scrolling (500+ tasks)
  * Timeline (Gantt-style) visualization
* **Custom Drag-and-Drop**
  * Built from scratch using pointer events (no external libraries)
  * Smooth animations with placeholder handling
  * Cross-column task movement with snap-back behavior
* **Performance Optimized**
  * Virtual scrolling for large datasets
  * Memoized components to prevent re-renders
  * Lazy loading and code splitting
  * Lighthouse score optimized (85+)
* **Real-Time Collaboration Simulation**
  * Simulated active users with live presence indicators
  * Avatar stacking and dynamic updates
* **Advanced Filtering System**
  * Multi-select filters (status, priority, assignee)
  * Date range filtering
  * URL-synced state for shareable views
  
## 🛠 Tech Stack
* React + TypeScript
* Zustand (state management)
* Tailwind CSS
* Vite

## ⚡ Highlights
* Handles 500+ tasks efficiently without performance degradation
* Fully custom implementations (no drag-and-drop or virtualization libraries)
* Clean, scalable architecture with feature-based structure
* Focus on real-world performance and UX

## 🚀 Getting Started
bash
npm install
npm run dev

## 🏗 Build & Preview
bash
npm run build
npm run preview

## 📊 Performance
Optimized for high performance with:
* Minimal re-renders
* Reduced bundle size
* Smooth interactions and scrolling

## 📌 Note
This project was built as a frontend engineering assessment focusing on performance, architecture, and user experience — not just UI rendering.
