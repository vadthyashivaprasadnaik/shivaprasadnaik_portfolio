# Vadthya Shiva Prasad Naik - Personal Portfolio Website

A modern, professional, and recruiter-friendly personal portfolio website. 

This website has been built **exclusively using the exact technical stack listed in your resume** to showcase your competencies directly. There is no React, Angular, next.js, or external heavy frame libraries. Instead, it utilizes standard, high-performance web engineering:

- **Backend**: Python + Flask Web Server
- **Frontend Framework**: HTML5 + Custom CSS3 + Bootstrap (v5.3 - heavily styled)
- **Interactive Scripting**: Vanilla JavaScript (ES6+) for theme management, typing carousels, reveal transitions, and interactive shell typing.

---

## 🛠️ Technology Stack Used

1. **Python & Flask**: The application is managed by a lightweight Flask backend (`app.py`), establishing robust routes for loading the page, serving your resume, and parsing contact submissions.
2. **HTML5 & Custom CSS3**: Leverages premium CSS variables, mesh gradients, glassmorphism panels (`backdrop-filter`), custom scrollbars, and keyframe animations.
3. **Bootstrap v5.3**: Enforces outstanding, production-ready grid layouts, typography hierarchies, and mobile responsiveness.
4. **Vanilla JavaScript**: Handles dark/light theme persistence, scroll progress monitoring, dynamic section ScrollSpy highlighting, scroll reveal observers, and asynchronous form postings.
5. **Interactive Terminal**: Custom typing engine (`terminal.js`) simulating a high-end IDE that compiles and prints your technical specs as a syntax-highlighted JSON object.

---

## 📂 Project Directory Structure

```text
PORTFOLIO/
│
├── app.py                  # Main Flask backend server (routes, form handler, download manager)
├── requirements.txt        # Python backend dependencies
├── README.md               # Project documentation (this file)
│
├── templates/              # HTML structure templates
│   ├── base.html           # Document structure, stylesheets, script references, header, and footer
│   └── index.html          # Custom portfolio dashboard (sections, stats, timelines, grids)
│
└── static/                 # Static assets directory
    ├── css/
    │   └── style.css       # Custom modern CSS (variables, themes, animations, components)
    ├── js/
    │   ├── main.js         # Navigation logic, typed carousel, form submission, scrollspy
    │   └── terminal.js     # Developer terminal simulator (Json typist, console highlighting)
    ├── resume/
    │   └── resume.txt      # Text-based fallback resume (Served dynamically if PDF isn't loaded)
    └── images/             # Profile pictures, badges, and project assets
```

---

## 🚀 How to Run the Website Locally

Ensure you have **Python 3.x** installed on your system.

### Step 1: Install Dependencies
Open your command terminal in the project directory (`PORTFOLIO/`) and install Flask:

```bash
pip install -r requirements.txt
```

### Step 2: Run the Flask Server
Launch the application:

```bash
python app.py
```

### Step 3: View in Browser
Open your browser and navigate to:
```text
http://127.5.5.1:5000/   or   http://localhost:5000/
```

---

## 💎 Features Designed Specifically for Recruiters

- **Immediate Impact Stats Banner**: Immediately highlights your high-impact qualifications (TCS CodeVita Rank 361, 250+ CodeChef solves, 3 internships, 7.66 CGPA) within 3 seconds of loading.
- **Problem-Challenge Focus**: Project descriptions describe not only *what* you built, but the *challenges solved* and *engineering choices*, demonstrating genuine software development depth.
- **Chronological Timelines**: High-contrast, clean timeline designs that visually lay out your academic progression and professional internships.
- **Persistent Light / Dark Switcher**: Recruiter-accessible dark-theme and professional high-contrast light-theme.
- **Secure Fallback Resumes**: Serves a structured text resume dynamically if the PDF is not uploaded, avoiding any broken download links.
- **Secure Asynchronous Contact Forms**: A fully wired contact form posting form-data asynchronously via standard JS `fetch()`, with built-in loading animations and validations.
