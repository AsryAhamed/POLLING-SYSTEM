# 🗳️ Online Polling System

A modern, full-featured online polling system built with React 18, Vite, and Tailwind CSS. Create polls, vote, and view real-time results with a beautiful, responsive interface.

![React](https://img.shields.io/badge/React-18.3.1-blue)
![Vite](https://img.shields.io/badge/Vite-5.1.4-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-cyan)

## ✨ Features

### Core Functionality
- **📝 Poll Creation**: Create polls with custom questions and multiple answer options (2-10 options)
- **🗳️ Voting System**: Cast votes with one-click simplicity
- **📊 Real-time Results**: View live poll results with percentage breakdowns
- **💾 Local Storage**: All data persists in browser localStorage (no backend required)
- **🔒 Vote Tracking**: Prevents duplicate voting per poll
- **📱 Responsive Design**: Works seamlessly on mobile, tablet, and desktop

### Advanced Features
- **🎨 Beautiful UI**: Clean, modern interface with smooth animations
- **🔍 Filtering & Sorting**: 
  - Filter by: All Polls, Not Voted, Already Voted
  - Sort by: Most Recent, Most Popular, Oldest First
- **📈 Statistics Dashboard**: View aggregate stats across all polls
- **✅ Vote Confirmation**: Visual feedback when voting
- **🎯 Progress Bars**: Animated progress bars showing vote distribution
- **🏆 Winner Highlighting**: Automatically highlights leading options
- **📝 Optional Descriptions**: Add context to your polls
- **🎨 Visual Indicators**: Icons and color coding for better UX

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd polling-system
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - The app will automatically open at `http://localhost:3000`
   - If not, manually navigate to the URL shown in your terminal

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
polling-system/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.jsx       # Navigation header
│   │   ├── PollCard.jsx     # Individual poll card with voting
│   │   ├── PollResults.jsx  # Detailed results display
│   │   └── EmptyState.jsx   # Empty state placeholder
│   ├── pages/               # Page components
│   │   ├── Polls.jsx        # Main polls listing page
│   │   ├── Results.jsx      # Results overview page
│   │   └── CreatePoll.jsx   # Poll creation page
│   ├── hooks/               # Custom React hooks
│   │   └── usePolls.js      # Poll management hook
│   ├── utils/               # Utility functions
│   │   └── localStorage.js  # localStorage operations
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles + Tailwind
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
└── postcss.config.js        # PostCSS configuration
```

## 🎯 Usage Guide

### Creating a Poll

1. Click **"Create Poll"** in the navigation
2. Enter your poll question (required)
3. Add a description (optional but recommended)
4. Add 2-10 answer options
5. Click **"Create Poll"** to publish

**Tips for great polls:**
- Keep questions clear and concise
- Provide distinct, non-overlapping options
- Add descriptions for context
- Limit options to 2-6 for easier decision making

### Voting on Polls

1. Browse polls on the **"Polls"** page
2. Select your preferred option
3. Click **"Submit Vote"**
4. View instant results with percentages

**Note:** You can only vote once per poll. Your vote is highlighted in green.

### Viewing Results

1. Navigate to **"Results"** page
2. View comprehensive statistics:
   - Total polls created
   - Total votes cast
   - Average votes per poll
3. See detailed breakdowns for each poll
4. Sort results by popularity or date

### Filtering & Sorting

**Filter Options:**
- **All Polls**: Show all available polls
- **Not Voted**: Show only polls you haven't voted on
- **Already Voted**: Show polls you've participated in

**Sort Options:**
- **Most Recent**: Newest polls first
- **Most Popular**: Highest vote count first
- **Oldest First**: Oldest polls first

## 🛠️ Technical Details

### Technologies Used

- **React 18.3.1**: Modern UI library with hooks
- **Vite 5.1.4**: Lightning-fast build tool
- **Tailwind CSS 3.4.1**: Utility-first CSS framework
- **React Router 6.22.0**: Client-side routing
- **React Icons 5.0.1**: Beautiful icon library

### State Management

- Uses React Hooks (`useState`, `useEffect`)
- Custom `usePolls` hook for centralized poll logic
- LocalStorage for data persistence

### Data Storage

All data is stored in browser localStorage:
- **polls**: Array of poll objects
- **votes**: Object tracking user votes

**Poll Object Structure:**
```javascript
{
  id: "1234567890",
  question: "Your question?",
  description: "Optional description",
  options: ["Option 1", "Option 2"],
  votes: [5, 3],
  totalVotes: 8,
  createdAt: "2024-02-16T10:30:00.000Z"
}
```

### Styling

- Tailwind CSS for utility-first styling
- Custom components in `@layer components`
- Responsive breakpoints: mobile, tablet, desktop
- Smooth transitions and animations
- Custom color palette with primary brand colors

## 🎨 Customization

### Changing Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Customize your brand colors
        500: '#your-color',
        600: '#your-color',
        // ...
      }
    }
  }
}
```

### Adding New Features

1. **Add a new page**: Create in `src/pages/`
2. **Add routing**: Update `src/App.jsx`
3. **Add new component**: Create in `src/components/`
4. **Extend localStorage**: Update `src/utils/localStorage.js`

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

**Note:** Requires localStorage support (enabled by default in modern browsers)

## 🤝 Contributing

This is a complete, production-ready polling system. Feel free to:
- Fork the repository
- Add new features
- Fix bugs
- Improve documentation

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🎓 Learning Resources

This project demonstrates:
- React functional components and hooks
- Client-side routing with React Router
- LocalStorage data persistence
- Responsive design with Tailwind CSS
- Form handling and validation
- State management patterns
- Modern JavaScript (ES6+)

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is busy, Vite will automatically use the next available port.

### LocalStorage Not Working
- Ensure cookies/storage is enabled in your browser
- Check browser console for errors
- Try clearing browser cache

### Dependencies Installation Issues
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the code comments
3. Inspect browser console for errors

---

**Built with ❤️ using React 18, Vite, and Tailwind CSS**
