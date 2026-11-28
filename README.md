# Udemy Course Reset

A lightweight browser extension that helps you reset completed lecture progress in Udemy courses.

**Version:** 1.2.0  
**Platform:** Google Chrome and Microsoft Edge  
**Extension Type:** Manifest V3  
**Technologies:** HTML, CSS, JavaScript

---

## 1. Introduction

**Udemy Course Reset** is a browser extension designed to help learners restart their Udemy courses by unmarking completed lecture progress.

Sometimes, after completing a course, you may want to go through all the lectures again from the beginning. Instead of manually unmarking completed lectures one by one, this extension provides a simple way to perform the operation from a single button.

With this extension, you can:

- Connect to your currently opened Udemy course.
- Identify the course you are viewing.
- Reset completed lecture progress using one button.
- Automatically interact with supported completion controls in the course curriculum.
- View the result of the reset operation.

The extension has a simple interface with a single reset button.

## 2. Features

### One-click course reset

Reset completed lecture progress using the **Reset Full Course Progress** button.

### Automatic course detection

The extension checks whether the currently active browser tab contains a Udemy course player.

### Curriculum-specific interaction

The extension targets progress controls inside the Udemy course curriculum rather than interacting with unrelated page elements.

### Simple user interface

The extension provides:

- Connection status
- Current course title
- Reset button
- Reset operation status

### Browser compatibility

The extension uses Chrome's Manifest V3 extension architecture and works in supported Chromium-based browsers, including Google Chrome and Microsoft Edge.

## 3. Project Structure

The project contains the following files:

```text
UdemyCourseReseter/
│
├── manifest.json
│
├── popup.html
│
├── popup.css
│
├── popup.js
│
├── scripts/
│   └── content.js
│
└── README.md
```

### File descriptions

| File | Purpose |
|---|---|
| `manifest.json` | Defines extension configuration, permissions and content scripts. |
| `popup.html` | Defines the extension popup structure. |
| `popup.css` | Handles popup styling and layout. |
| `popup.js` | Handles popup interactions and communication with the Udemy page. |
| `scripts/content.js` | Detects the course and interacts with supported curriculum progress controls. |
| `README.md` | Project documentation and installation instructions. |

## 4. Technologies Used

**HTML5**

Used to create the extension popup interface.

**CSS3**

Used to style the popup, including buttons, status indicators, cards and layout.

**JavaScript**

Used to implement the extension functionality, including:

- Detecting the active browser tab.
- Checking whether a Udemy course is open.
- Communicating between the popup and the Udemy webpage.
- Identifying supported course progress controls.
- Performing the reset operation.

**Chrome Extensions API**

Used for browser extension functionality such as:

- `chrome.tabs.query()`
- `chrome.tabs.sendMessage()`
- Content scripts
- Manifest V3 configuration

No backend server or database is required.

## 5. How the Extension Works

The extension uses a popup script and a content script.

### Step 1: Open a Udemy course

The user opens a course player on Udemy.

Example:

```text
https://www.udemy.com/course/course-name/learn/lecture/123456
```

### Step 2: Open the extension

The user clicks the Udemy Course Reset extension icon in the browser toolbar.

### Step 3: Course detection

The popup JavaScript checks the active browser tab.

It verifies:

- Whether the website belongs to Udemy.
- Whether the current URL is a course player page.
- Whether the content script can communicate with the page.

If the course is detected, the popup displays the course title and connection status.

### Step 4: Start the reset

The user clicks:

**Reset Full Course Progress**

The popup sends a message to the content script:

```javascript
{
    action: "RESET_COURSE"
}
```

### Step 5: Curriculum interaction

The content script:

1. Locates the supported Udemy course curriculum sidebar.
2. Identifies supported completed lecture progress controls.
3. Clicks the controls to unmark completed lectures.
4. Allows Udemy time to process the changes.
5. Checks the remaining visible completed controls.
6. Restores curriculum sections that it expanded.

### Step 6: Display the result

The content script sends the result back to the popup.

The popup displays whether the reset completed or whether some completed controls remain.

**Note:** The extension interacts with Udemy's existing webpage interface. It does not use an official Udemy course-reset API.

## 6. Installation Guide

You do not need to install Node.js, Python, or any additional software to run this extension.

All you need is a Chromium-based browser.

### Option A: Install in Google Chrome

**Step 1: Download or obtain the project**

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Alternatively, download the project as a ZIP file and extract it.

**Step 2: Open Chrome Extensions**

Open Google Chrome and enter:

```text
chrome://extensions/
```

**Step 3: Enable Developer Mode**

Find the Developer mode toggle in the top-right corner and enable it.

**Step 4: Load the extension**

Click:

```text
Load unpacked
```

Select the extracted `UdemyCourseReseter` folder.

Make sure you select the folder containing `manifest.json`, not the parent folder.

**Step 5: Verify installation**

You should see:

```text
Udemy Course Reset
Version 1.2.0
```

The extension is now installed.

### Option B: Install in Microsoft Edge

**Step 1: Open Edge Extensions**

Enter:

```text
edge://extensions/
```

**Step 2: Enable Developer Mode**

Enable the Developer mode option.

**Step 3: Load the extension**

Click:

```text
Load unpacked
```

Select your `UdemyCourseReseter` project folder.

**Step 4: Verify installation**

The Udemy Course Reset extension should appear in your installed extensions list.

You can pin it to the browser toolbar for easy access.

## 7. How to Use

Follow these steps whenever you want to reset a course.

**Step 1: Log in to Udemy**

Open your browser and log in to your Udemy account.

**Step 2: Open the course**

Navigate to the course you want to reset.

For example:

```text
https://www.udemy.com/course/course-name/learn/
```

**Step 3: Open Course Content**

Make sure the Course Content curriculum sidebar is available.

**Step 4: Open the extension**

Click the Udemy Course Reset icon in the browser toolbar.

The extension should display:

- Connected to Udemy
- Your current course title

**Step 5: Reset the course**

Click:

```text
Reset Full Course Progress
```

The extension will start the reset operation immediately.

**Step 6: Verify the result**

Check the course curriculum to confirm that completed lectures have been unmarked.

If any completed lectures remain, refresh the course page and check their status.

## 8. Important Notes and Limitations

Please read these points before using the extension.

1. The extension is designed for Udemy course player pages.
2. The Course Content curriculum sidebar must be available.
3. Only progress controls supported by the current extension selectors can be reset.
4. Udemy may change its website structure, which can affect extension compatibility.
5. Some Udemy course activities, including assignments, may not support manual unmarking.
6. Udemy may automatically mark a lecture complete when its video finishes playing.
7. Autoplay should be disabled if you want to avoid another lecture being completed during playback.
8. The extension cannot guarantee that every course activity or server-side progress record will be reset.
9. Always verify the result directly on Udemy.

**Important:** This extension does not delete course enrolments, purchase history, certificates, quiz submissions or assignment records.

It is intended to reset supported completed lecture progress, not erase your entire Udemy account history.

## 9. Troubleshooting

### Problem 1: Extension is not detected

**Possible reason:** The current page is not a Udemy course player.

**Solution:**

- Open a Udemy course.
- Refresh the page.
- Open the extension again.

### Problem 2: Extension popup is not opening

**Possible reason:** The extension has not loaded correctly.

**Solution:**

1. Open `chrome://extensions/` or `edge://extensions/`.
2. Find Udemy Course Reset.
3. Click Reload.
4. Try opening the extension again.

### Problem 3: Reset button is disabled

**Possible reason:** The extension cannot detect a supported Udemy course page.

**Solution:**

- Navigate to the course player.
- Refresh the page.
- Make sure you are logged in.
- Open the extension again.

### Problem 4: Some lectures remain completed

**Possible reason:**

- Udemy has changed its curriculum interface.
- Some controls are not supported.
- Some activities cannot be manually unmarked.
- Udemy has not yet processed the progress update.

**Solution:**

- Refresh the Udemy course page.
- Check the remaining completed lectures.
- Do not assume the reset succeeded unless the course page confirms it.

### Problem 5: Extension stopped working after a Udemy update

Udemy can update its website interface at any time.

If the extension stops working:

1. Inspect the Udemy course curriculum structure.
2. Check the browser console for errors.
3. Review the selectors in `scripts/content.js`.
4. Update the selectors to match the supported curriculum interface.
5. Reload the extension.

## 10. Development Setup

If you want to modify or improve this project, follow these steps.

### Requirements

- Google Chrome or Microsoft Edge
- Visual Studio Code (recommended)
- Basic knowledge of HTML, CSS and JavaScript

### Open the project

Open the project folder in Visual Studio Code.

### Modify the files

Depending on your requirement:

- Change the popup layout in `popup.html`.
- Modify styling in `popup.css`.
- Update popup behaviour in `popup.js`.
- Modify Udemy page interaction in `scripts/content.js`.
- Change extension permissions and configuration in `manifest.json`.

### Apply your changes

1. Save the modified files.
2. Open the browser extensions page.
3. Click Reload on Udemy Course Reset.
4. Refresh the Udemy course page.
5. Test the updated functionality.

## 11. Privacy and Security

Udemy Course Reset is designed to run locally in the user's browser.

- No separate backend server is required.
- No database is required.
- No account credentials are collected by the extension.
- No Udemy password is requested.
- No external analytics or tracking service is configured in this project.
- The extension uses the Udemy webpage already open in the browser.

The extension requires access to Udemy pages so that its content script can interact with supported curriculum controls.

Only install extensions from sources you trust.

## 12. Future Improvements

Potential improvements include:

- Better support for different Udemy curriculum layouts.
- More robust progress-control detection.
- Improved reset verification.
- Detailed reset reports.
- Better handling of dynamically loaded curriculum sections.
- Compatibility testing against Udemy interface updates.
- Optional reset progress indicators.

## 13. Contributing

Contributions and improvements are welcome.

If you find a bug or have an idea for an improvement:

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Test the extension.
5. Submit a pull request.

Please test changes on a course where you are comfortable modifying your learning progress.

## 14. Disclaimer

Udemy Course Reset is an independent, community-developed browser extension.

It is not an official Udemy product and is not affiliated with, endorsed by, or sponsored by Udemy.

The extension interacts with Udemy's webpage interface, which may change over time. Functionality and reset results are therefore not guaranteed for every course.

Users are responsible for ensuring their use of the extension complies with Udemy's applicable terms and policies.

---

## Author

**Udemy Course Reset**

Built with HTML, CSS and JavaScript.

**Version:** 1.2.0
