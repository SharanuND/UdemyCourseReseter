
const statusDot = document.getElementById("statusDot");
const statusTitle = document.getElementById("statusTitle");
const statusDescription = document.getElementById("statusDescription");

const courseTitle = document.getElementById("courseTitle");
const courseDescription = document.getElementById("courseDescription");

const resetButton = document.getElementById("resetButton");

let currentTabId = null;
let isResetting = false;

function setStatus(title, description, color) {
    statusTitle.textContent = title;
    statusDescription.textContent = description;
    statusDot.style.background = color;
}

async function initialize() {
    try {
        const tabs = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        const tab = tabs[0];

        if (!tab?.id || !tab.url) {
            throw new Error("No active browser tab found.");
        }

        const url = new URL(tab.url);

        if (
            url.hostname !== "udemy.com" &&
            !url.hostname.endsWith(".udemy.com")
        ) {
            throw new Error("Please open a Udemy course page.");
        }

        currentTabId = tab.id;

        const response = await chrome.tabs.sendMessage(
            currentTabId,
            { action: "CHECK_COURSE" }
        );

        if (!response?.isCourse) {
            throw new Error("Please open a Udemy course player.");
        }

        courseTitle.textContent = response.title;
        courseDescription.textContent =
            "Your course is ready for a progress reset.";

        setStatus(
            "Connected to Udemy",
            "Course page detected.",
            "#39d98a"
        );

        resetButton.disabled = false;

    } catch (error) {
        courseTitle.textContent = "No course detected";
        courseDescription.textContent =
            "Open a Udemy course player and refresh the page.";

        setStatus(
            "Udemy not detected",
            error.message,
            "#f0ad4e"
        );

        resetButton.disabled = true;
    }
}

resetButton.addEventListener("click", async () => {
    if (!currentTabId || isResetting) return;

    isResetting = true;
    resetButton.disabled = true;
    resetButton.textContent = "Resetting...";

    setStatus(
        "Reset in progress",
        "Updating course lecture progress.",
        "#f0ad4e"
    );

    try {
        const response = await chrome.tabs.sendMessage(
            currentTabId,
            { action: "RESET_COURSE" }
        );

        if (!response?.success) {
            throw new Error(
                response?.message || "Reset could not be completed."
            );
        }

        setStatus(
            response.remaining === 0
                ? "Reset completed"
                : "Reset partially completed",
            response.message,
            response.remaining === 0 ? "#39d98a" : "#f0ad4e"
        );

    } catch (error) {
        setStatus(
            "Reset unsuccessful",
            error.message,
            "#f87171"
        );

    } finally {
        isResetting = false;
        resetButton.disabled = false;
        resetButton.innerHTML =
            '<span class="reset-icon">↻</span> Reset Full Course Progress';
    }
});

initialize();
