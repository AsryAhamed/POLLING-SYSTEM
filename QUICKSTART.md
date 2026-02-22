# 🚀 Quick Start Guide

## Installation & Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The application will open automatically at `http://localhost:3000`

---

## First Time Using the App?

When you first open the application, you'll see **3 sample polls** already created for demonstration purposes. These help you understand how the polling system works.

### What You Can Do:

#### 1️⃣ Vote on Existing Polls
- Go to the **"Polls"** page (default view)
- Browse the sample polls
- Click on an option to select it
- Click **"Submit Vote"** to cast your vote
- See instant results with percentages!

#### 2️⃣ Create Your Own Poll
- Click **"Create Poll"** in the navigation
- Enter a question (e.g., "What's your favorite color?")
- Add 2-10 answer options
- Optionally add a description
- Click **"Create Poll"**
- Your poll is now live!

#### 3️⃣ View Results
- Click **"Results"** in the navigation
- See statistics for all polls
- View detailed vote breakdowns
- Check which options are winning

---

## Key Features to Try

### 🔍 Filter Polls
On the Polls page, use the filter dropdown to:
- View all polls
- Show only polls you haven't voted on
- Show polls you've already voted on

### 📊 Sort Results
Sort polls by:
- **Most Recent** - Newest polls first
- **Most Popular** - Highest vote counts first
- **Oldest First** - See polls in chronological order

### 🎨 Responsive Design
Try resizing your browser or opening on mobile - the interface adapts beautifully!

---

## Sample Polls Included

1. **"What's your favorite programming language?"**
   - JavaScript, Python, Java, TypeScript, Go

2. **"Best time for daily standup meetings?"**
   - 9:00 AM, 10:00 AM, 2:00 PM, 4:00 PM

3. **"Which framework should we use for the next project?"**
   - React, Vue, Angular, Svelte

---

## Data Persistence

✅ All your polls and votes are saved in **browser localStorage**
- Your data persists even after closing the browser
- Data is specific to this browser/device
- Clearing browser data will reset the polls

---

## Troubleshooting

### Can't Install Dependencies?
```bash
# Clear cache and try again
npm cache clean --force
npm install
```

### Port 3000 Already in Use?
Vite will automatically use the next available port (3001, 3002, etc.)

### Want to Start Fresh?
Open browser DevTools → Application → Local Storage → Clear all data

---

## Next Steps

1. **Create your first poll** using the "Create Poll" page
2. **Share it with friends** (they can access it via the same URL)
3. **Vote and see results** update in real-time
4. **Explore filtering and sorting** options
5. **Check the full README.md** for advanced features

---

## Need Help?

- Check `README.md` for detailed documentation
- Review code comments for technical details
- Open browser console to debug issues

**Happy Polling! 🗳️**
