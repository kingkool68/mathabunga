# Product Specification

Mathabunga is geared toward elementary school–age kids and their parents to help build fluency with math facts: addition, subtraction, multiplication, and division.

There are two main features: **Worksheets** and **Online Flash Cards**.

---

## Core Math Generation Rules

Shared across both Worksheets and Flash Cards:

- **Operations:** Addition, subtraction, multiplication, division. Users can practice a single operation or mix multiple operations in one worksheet or session.
- **Number range (Min / Max):**
  - *Addition & Multiplication:* Operands fall within `[min, max]`.
  - *Subtraction:* Non-negative answers (`a >= b`) by default, with an optional toggle to allow negative results.
  - *Division:* Whole-number answers only (no remainders). `[min, max]` bounds apply to the **factors and quotient** (e.g., `1–12` generates facts from the 12×12 table, up to `144 ÷ 12 = 12`).
- **Duplicate handling:** Avoid duplicate problems until all unique facts in the chosen range have been used; if more problems are requested, cycle through the pool evenly while avoiding back-to-back repeats.

---

## 1. Worksheets

Generate a printable worksheet of math problems.

### Options
- **Number of problems**
- **Orientation:** Horizontal or vertical
- **Operations:** Single or mixed (addition, subtraction, multiplication, division)
- **Number range:** Minimum and maximum numbers (plus optional negative subtraction toggle)
- **Header:** Optional Name / Date / Score header
- **Answer key:** Toggle whether to include a matching printable answer key (on its own page break)

### Print & Grid Layout
- Printed via browser `window.print()` and dedicated `@media print` CSS.
- Uses clean column/row density presets that auto-paginate cleanly across multiple pages.
- Supports both **US Letter** and **A4** paper sizes.

---

## 2. Online Flash Cards

Continuous math flash cards that can be completed in a desktop browser or on a phone.

### Input Modes
- **Keyboard**
- **On-screen custom number pad**
- **Voice mode:** Speak answers out loud with number recognition

### Practice Modes
- **Timer mode:** Set a time limit and complete as many problems as possible
- **Set problem count:** Complete a fixed number of problems and measure total time
- **Pure audio mode:** Problems are read aloud and answered by voice (designed for hands-free use, e.g., while driving with the phone screen awake on a dash/cupholder)

### Answer Flow
- **Auto-submit on expected digit count:** As soon as the entered digits reach the length of the correct answer (inspired by `hakim.se/quiz`), the answer is evaluated immediately—no Enter press required. *(Note: handle minus sign `-` cleanly when negative subtraction is enabled.)*
- **Wrong answers:** Briefly flash the correct answer and advance to the next problem.

### Stats & Profiles
- **Tracked in all modes:** Correct count, incorrect count, current/best streak, and time to answer each problem.
- **Persistence:** Session history and per-fact stats are persisted locally on-device (`IndexedDB` / `localStorage`).
- **Kid profiles:** Optional simple local profiles (e.g., "Sam", "Maya") so siblings on a shared device keep separate stats.
