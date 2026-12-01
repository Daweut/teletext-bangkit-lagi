# Requirements — Teletext Viewer

## User Stories & Acceptance Criteria (EARS format)

---

### 1. Full-screen teletext display

**US-1** As a viewer I want a full-screen teletext display so that the experience feels authentic.

- **EARS-1.1** The system SHALL render all pages on a black background using a fixed 40-column × 24-row character grid.
- **EARS-1.2** The system SHALL display text using a blocky, monospace bitmap-style font at all times.
- **EARS-1.3** The system SHALL support the teletext color set: red, green, yellow, blue, magenta, cyan, white (foreground) on black (default background).

---

### 2. Header row

**US-2** As a viewer I want a header on every page so that I know which page I'm on and the current time.

- **EARS-2.1** The system SHALL display a header row on every page containing: page number (left), service name "TELETEXT BANGKIT" (center), and current date + time (right).
- **EARS-2.2** The system SHALL update the clock in the header every second without re-rendering the rest of the page.
- **EARS-2.3** When the display is active, the header SHALL remain visible and correctly formatted at all times.

---

### 3. Reveal effect

**US-3** As a viewer I want rows to appear sequentially when a page loads so that the experience feels like a real teletext decoder.

- **EARS-3.1** When a new page loads, the system SHALL reveal rows sequentially from top to bottom with a short delay between each row.
- **EARS-3.2** The system SHALL complete the full reveal within 1.5 seconds of the page being selected.
- **EARS-3.3** While reveal is in progress, the page number in the header SHALL be shown; the content rows SHALL be blank until their reveal turn.

---

### 4. Page number navigation — keyboard

**US-4** As a viewer I want to type a 3-digit page number on my keyboard so that I can navigate exactly like old teletext.

- **EARS-4.1** When the viewer types exactly 3 digit characters, the system SHALL load the matching page.
- **EARS-4.2** While digits are being entered, the system SHALL display the entered digits in the header's page number area.
- **EARS-4.3** If fewer than 3 digits are entered and no further digit is received within 3 seconds, the system SHALL cancel the entry and restore the current page number.

---

### 5. Page number navigation — on-screen keypad

**US-5** As a viewer I want an on-screen numeric keypad so that I can navigate without a keyboard (e.g. on touch devices).

- **EARS-5.1** The system SHALL display a numeric keypad (0–9) accessible from the viewer.
- **EARS-5.2** When three digits are entered via the keypad, the system SHALL load the matching page, identical to keyboard entry.

---

### 6. Fastext colored buttons

**US-6** As a viewer I want four colored Fastext buttons under the screen so that I can jump to linked pages with one press.

- **EARS-6.1** The system SHALL display four buttons (red, green, yellow, blue) below the teletext screen at all times.
- **EARS-6.2** Each button SHALL show the label and target page number defined in the current page's Fastext footer line.
- **EARS-6.3** When a Fastext button is activated, the system SHALL navigate to the corresponding page number.
- **EARS-6.4** When a page has no Fastext link for a given color, the corresponding button SHALL be visually inactive.

---

### 7. Page-not-found page

**US-7** As a viewer I want a helpful error page when I enter an unknown page number so that I can recover without refreshing the browser.

- **EARS-7.1** When a requested page number does not exist in built-in or user pages, the system SHALL display a "PAGE NOT FOUND" teletext-style page.
- **EARS-7.2** The PAGE NOT FOUND page SHALL include a link/button to return to page 100.

---

### 8. Built-in pages

**US-8** As a viewer I want a set of built-in pages in Bahasa Indonesia so that the service has content out of the box.

- **EARS-8.1** The system SHALL include exactly these built-in pages: 100 (Index), 101 (News headlines), 102 (News story), 200 (Weather), 300 (Football league/results), 301 (Football story), 400 (About/editor guide), 888 (Credits).
- **EARS-8.2** Built-in page content SHALL be in Bahasa Indonesia.
- **EARS-8.3** The system SHALL render all built-in pages using the same renderer used for user pages.

---

### 9. URL routing

**US-9** As a viewer I want to open a page directly via `?p=NNN` so that I can share links to specific pages.

- **EARS-9.1** When the page is loaded with `?p=NNN` in the URL, the system SHALL load page NNN on startup.
- **EARS-9.2** When the viewer navigates to a page, the system SHALL update the URL query parameter to `?p=NNN`.
