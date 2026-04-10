# What Can I Eat? v2.0

A mobile-first Arabian food discovery app — React + Vite, no backend.

## Architecture

- **Framework**: React 18 + Vite 5
- **Port**: 5000
- **Styling**: Custom CSS design system (no external UI library)
- **State**: React useState + localStorage persistence
- **i18n**: Simple translation object (English + Arabic)

## Dataset

- **750 meals** generated from 140 hand-crafted base meals
- 5 regional variants per main/grilled/street/breakfast/vegetarian
- 2 style variants per dessert and drink
- Each meal has: name, Arabic name, description, category, tags, calories, isPopular, emoji, gradient

## Project Structure

```
src/
├── data/
│   ├── meals.js          # 750 meals + generator + categories
│   └── translations.js   # English + Arabic translation objects + getT()
├── styles/
│   └── design.css        # Full design system (tokens, animations, layout)
├── components/
│   ├── BottomNav.jsx     # 4-tab nav, RTL-aware, translation-aware
│   ├── SearchBar.jsx     # Rounded search with clear button
│   ├── Tag.jsx           # Color-coded tag chips
│   ├── Toast.jsx         # Fixed-position toast notification
│   └── FoodCard.jsx      # 5 card variants with calorie badge + "Light" indicator
├── screens/
│   ├── Onboarding.jsx    # 3-slide intro
│   ├── Dashboard.jsx     # Search, categories, sort, 3 scrollable sections
│   ├── Discover.jsx      # Grid, pagination (Load More), multi-filter, sort, Low Cal filter
│   ├── MealDetail.jsx    # Full-screen overlay with calories, ingredients, actions
│   ├── Saved.jsx         # Grid/list toggle, clear all, calorie display
│   ├── Settings.jsx      # Dark mode, language switcher (EN/AR), clear saved
│   └── RandomMeal.jsx    # Animated random picker
└── App.jsx               # Root: routing, saved state, dark mode, language, toast
```

## Features

- **750 Arabian meals** across 7 categories
- **Real-time search** + multi-filter chips
- **Sort**: calories ascending/descending, popular first
- **Pagination**: Load More (20 per page) in Discover
- **Calories** on every card with "Light" badge (≤300 kcal)
- **Low Cal filter** in Discover
- **Save/unsave** with toast feedback, persisted to localStorage
- **Dark mode** persisted to localStorage
- **Language switch** (EN ↔ Arabic) with RTL layout support, persisted
- **Clear saved meals** from Saved screen and Settings
- **Random meal picker** with animation
- Skeleton loading placeholders
- Smooth animations and micro-interactions

## Running

```bash
npm run dev
```
