# Requirements — Page Editor

## User Stories & Acceptance Criteria (EARS format)

---

### 1. Editor form

**US-1** As a creator I want a form to define my page so that I can specify its number, title, and content.

- **EARS-1.1** The system SHALL provide an input field for a page number (integer 100–899).
- **EARS-1.2** The system SHALL provide an input field for a page title (max 32 characters).
- **EARS-1.3** The system SHALL provide up to 20 content line editors, each with a text input and a color selector.
- **EARS-1.4** The system SHALL allow the creator to add or remove individual content lines up to the 20-line limit.

---

### 2. Per-line color selection

**US-2** As a creator I want to choose the foreground color for each line so that my page uses teletext's authentic color palette.

- **EARS-2.1** Each line editor SHALL offer a choice of exactly these colors: white, red, green, yellow, blue, magenta, cyan.
- **EARS-2.2** The system SHALL apply the selected color to the entire line in the live preview.
- **EARS-2.3** The color selector SHALL be visually represented in the corresponding teletext color (not plain text alone).

---

### 3. Block-character palette

**US-3** As a creator I want a block-character palette so that I can insert teletext-style pixel art characters without memorizing Unicode.

- **EARS-3.1** The system SHALL display a clickable palette containing at minimum: █ ▀ ▄ ▌ ▐ ░ ▒ ▓.
- **EARS-3.2** When a palette character is clicked, the system SHALL insert it at the current cursor position in the active line text input.
- **EARS-3.3** The palette SHALL be accessible from any line editor without scrolling away from the form.

---

### 4. Live preview

**US-4** As a creator I want a live teletext-style preview of my page so that I can see exactly how it will look to viewers.

- **EARS-4.1** The system SHALL render a live preview using the same renderer (`app.js`) used by the viewer.
- **EARS-4.2** The preview SHALL update immediately (without user action) whenever any form field changes.
- **EARS-4.3** The preview SHALL show the full 40-column × 24-row grid, including the header row with the page number and "TELETEXT BANGKIT".

---

### 5. Save to localStorage

**US-5** As a creator I want to save my page to the browser so that it becomes reachable by its page number.

- **EARS-5.1** When the creator activates Save, the system SHALL write the page to localStorage under its page number.
- **EARS-5.2** After saving, the system SHALL make the page immediately navigable in the viewer by its number.
- **EARS-5.3** The system SHALL validate that the page number is in the range 100–899 before saving; if not, the system SHALL display an inline error.
- **EARS-5.4** The system SHALL validate that the page title is not empty before saving; if not, the system SHALL display an inline error.

---

### 6. Built-in page protection

**US-6** As a creator I want to be warned if my chosen page number clashes with a built-in page so that I do not accidentally shadow existing content.

- **EARS-6.1** When the creator enters a page number that matches a built-in page (100, 101, 102, 200, 300, 301, 400, 888), the system SHALL display a prominent warning.
- **EARS-6.2** The system SHALL prevent saving over a built-in page number.

---

### 7. Shareable `?p=NNN` links

**US-7** As a creator I want a shareable link for my saved page so that I can send it to others.

- **EARS-7.1** After a page is saved, the system SHALL display a shareable URL in the form `?p=NNN`.
- **EARS-7.2** When a viewer opens that URL, the system SHALL load the corresponding user page from localStorage (if present) or display PAGE NOT FOUND.

---

### 8. JSON export

**US-8** As a creator I want to export all my user pages as a JSON file so that I can back them up or move them to another browser.

- **EARS-8.1** The system SHALL provide an Export button that triggers download of a JSON file containing all user pages stored in localStorage.
- **EARS-8.2** The exported JSON SHALL use the standard page data model: `{ number, title, lines }` per page.
- **EARS-8.3** The exported filename SHALL be `teletext-pages.json`.

---

### 9. JSON import

**US-9** As a creator I want to import a previously exported JSON file so that I can restore my pages in a new browser.

- **EARS-9.1** The system SHALL provide an Import button that opens a file picker accepting `.json` files.
- **EARS-9.2** When a valid JSON file is imported, the system SHALL merge the pages into localStorage, overwriting any existing user pages with the same numbers (but never built-in pages).
- **EARS-9.3** When an imported file is invalid JSON or does not conform to the page data model, the system SHALL display an error message and make no changes to localStorage.
- **EARS-9.4** After a successful import, the system SHALL confirm how many pages were imported.

---

### 10. Edit existing user page

**US-10** As a creator I want to open an existing user page in the editor so that I can update it.

- **EARS-10.1** The system SHALL provide a way to open any saved user page in the editor form pre-populated with its current data.
- **EARS-10.2** When an existing page is loaded into the editor and saved, the system SHALL overwrite the previous version in localStorage.
