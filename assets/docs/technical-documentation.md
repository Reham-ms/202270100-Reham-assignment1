# Technical Documentation (Assignment 1)

## Overview
This project is a simple personal portfolio website built with:
- HTML for structure
- CSS for styling and responsiveness
- JavaScript for interactivity



## Features Implemented
### 1) Responsive Layout
- Uses CSS Grid for major sections (hero layout, project cards, contact grid).
- Uses Flexbox for navigation and button layouts.
- Mobile breakpoint at 900px:
    - Navigation becomes a dropdown menu (hamburger button)
    - Projects and contact sections stack vertically

### 2) Theme Toggle (JavaScript)
- A theme toggle button switches between dark and light modes.
- The selected theme is saved in `localStorage` so it persists after refresh.
- The theme is applied via `data-theme="dark|light"` attribute on `<html>`.

### 3) Greeting Message (JavaScript)
- The hero greeting changes based on local time:
    - Morning / Afternoon / Evening

### 4) Contact Form Validation (JavaScript)
- Validates:
    - Name: minimum 2 characters
    - Email: basic email pattern
    - Message: minimum 10 characters
- Displays inline error messages.
- On success, shows a confirmation message (no backend submission).

## File Structure
- `index.html`: main content and layout
- `css/styles.css`: all styles, variables, responsive rules
- `js/script.js`: all interactivity and validation logic
- `assets/images`: placeholder images
- `docs`: AI usage report + this technical documentation

## Testing
- Tested on responsive mode in browser DevTools:
    - Mobile: 390px width
    - Tablet: 768px width
    - Desktop: 1200px width
- Verified theme persistence by refreshing the page.
- Checked form validation messages with invalid inputs.

## Known Limitations
- No backend: messages are not stored or sent.
- Email validation is intentionally simple for assignment scope.
