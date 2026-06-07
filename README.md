#  Music Looper

<img width="1452" height="926" alt="image" src="https://github.com/user-attachments/assets/c64d4d49-7450-4bd5-9953-d9cffe1e2cfa" />

[![HTML5](https://img.shields.io/badge/HTML5-Markup-E34F26?logo=html5\&logoColor=white)]()
[![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?logo=css3\&logoColor=white)]()
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript\&logoColor=black)]()
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)]()

---

## Description

**Music Looper** is a web-based music player built using **HTML5, CSS3, and Vanilla JavaScript**. It provides standard audio playback controls along with a custom looping feature that allows users to repeatedly play specific sections of a song.

The application is designed for musicians, language learners, dancers, content creators, and anyone who needs precise control over audio playback and repetition.

---

## Features

### Audio Playback

* Play and pause music tracks
* Skip between tracks
* Smooth audio playback controls
* Real-time playback updates

### Custom Music Looper

* Set custom loop start time
* Set custom loop end time
* Automatically repeat selected sections
* Ideal for practice and focused listening

### Track Information

* Display album artwork
* Show song title
* Display artist information
* Dynamic track updates

### Interactive Progress Bar

* Real-time playback tracking
* Seek to any position in the track
* Current time and duration display
* Interactive timeline navigation

### User-Friendly Interface

* Clean and modern design
* Responsive layout
* Font Awesome icons for controls
* Easy-to-use music player interface

---

## Tech Stack

### Frontend

* **HTML5** (Semantic Structure)
* **CSS3** (`style.css` for custom styling)

### Iconography

* **Font Awesome** (via CDN)

### Logic & Interactivity

* **Vanilla JavaScript**

  * Audio playback management
  * Loop creation functionality
  * Progress tracking
  * UI interactions

### Environment / Hosting

* **Node.js v18+**
* **Vite Development Server**
* **Live Server (Optional)**

---

# Getting Started

## Prerequisites

Before running the project, ensure you have the following installed:

* Node.js v18 or higher
* npm (comes with Node.js)
* Git

Verify installation:

```bash
node -v
npm -v
git --version
```

---

## Installation

### 1. Clone the Repository

```bash
git clone <repo-url>
```

### 2. Navigate to the Project Directory

```bash
cd music-looper
```

### 3. Install Dependencies

```bash
npm install
```

---

## Environment Setup

Create a `.env` file in the root directory:

```env
PORT=3000
HOST=127.0.0.1
```

Example:

```env
PORT=3000
HOST=127.0.0.1
```

---

# Running the Application

## Development Mode

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to:

```text
http://127.0.0.1:3000
```

or

```text
http://localhost:3000
```

---

## Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## Alternative: Using Live Server

If you're not using Vite:

1. Open the project in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

---

# Usage

1. Launch the application.
2. Select or load an audio track.
3. Use playback controls to play, pause, or skip.
4. Set a **Loop Start Time**.
5. Set a **Loop End Time**.
6. Enable looping.
7. The selected audio segment will repeat automatically.

### Example

```text
Loop Start: 00:30
Loop End:   00:45
```

The player will continuously loop the section between 30 and 45 seconds.

---

# Project Structure

```text
music-looper/
│
├── index.html
├── style.css
├── app.js
│
├── assets/
│   ├── audio/
│   ├── images/
│
├── screenshots/
│   └── music-looper-preview.png
│
├── .env
├── package.json
└── README.md
```

---

# Testing

Run tests using:

```bash
npm test
```

> Note: Automated tests may be added in future releases using frameworks such as Jest, Vitest, or Cypress.

---

# Contributing

Contributions are welcome!

### How to Contribute

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to GitHub

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

Please ensure your code is well-documented and follows the project's coding standards.

---

# License

This project is licensed under the **MIT License**.

You are free to use, modify, distribute, and contribute to this project under the terms of the MIT License.

For more details, see the `LICENSE` file.

---

## Support

If you find this project useful, consider giving it a star on GitHub!

```text
⭐  Star this repository to support future development.
```
