# Etch-a-Sketch

A browser-based interactive drawing application built with **HTML, CSS, and vanilla JavaScript**. Inspired by the classic Etch-a-Sketch concept, this project allows users to create pixel-based drawings by hovering over a dynamically generated grid.

## Overview

Etch-a-Sketch is a front-end development project focused on practicing JavaScript DOM manipulation, event handling, and CSS Flexbox. Users can interact with individual grid cells to create drawings, customize the grid dimensions, and experiment with color effects.

## Features

- **Dynamic Grid Generation:** Automatically generates a 16 × 16 drawing grid on initial load.
- **Interactive Drawing:** Changes individual square colors when the mouse enters them.
- **Customizable Grid Size:** Allows users to generate a new grid with a configurable number of squares per side, up to 100.
- **Consistent Drawing Area:** Maintains the same overall grid dimensions regardless of the selected grid size.
- **Random RGB Colors:** Generates randomized colors during mouse interactions.
- **Progressive Darkening:** Applies a progressive darkening effect to individual squares with repeated interactions.

## Technologies Used

- HTML5 – Page structure and semantic markup.
- CSS3 – Styling, Flexbox layout, and responsive dimensions.
- JavaScript (ES6+) – Dynamic element creation, DOM manipulation, event listeners, and application logic.

## Getting Started

### Prerequisites

A modern web browser and a code editor such as Visual Studio Code.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Yohannes022/etch-a-sketch.git
   ```

2. Navigate to the project directory:

   ```bash
   cd etch-a-sketch
   ```

3. Open `index.html` in your browser.

Alternatively, open the project folder in Visual Studio Code and use the Live Server extension.

## How to Use

1. Open the application in your browser.
2. Move your mouse across the grid to draw.
3. Use the **Change Grid Size** button to customize the number of squares per side.
4. Enter a whole number between 1 and 100.
5. Continue drawing on your newly generated grid.

## Project Structure

```text
etch-a-sketch/
├── index.html    # Application structure
├── style.css     # Styling and Flexbox layout
├── script.js     # Grid generation and interaction logic
└── README.md     # Project documentation
```

## Learning Objectives

This project was developed to strengthen practical understanding of:

- JavaScript DOM manipulation and dynamic element creation.
- Event listeners and mouse interaction.
- Functions, parameters, loops, and conditional logic.
- CSS Flexbox and responsive element sizing.
- JavaScript-to-CSS interaction.
- Git version control and GitHub repository management.

## Acknowledgements

This project is part of the [The Odin Project – Foundations](https://www.theodinproject.com/paths/foundations/courses/foundations) curriculum.

---

**Built as part of my journey in frontend development.**