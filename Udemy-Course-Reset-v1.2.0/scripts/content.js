
console.log("Udemy Course Reset v1.2.0 loaded.");

const delay = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

function isCoursePage() {
    return window.location.pathname.startsWith("/course/");
}

/*
 * Find the course curriculum sidebar only.
 * Do not fall back to document or main page:
 * that could affect tabs and video controls.
 */
function getCourseSidebar() {
    const selectors = [
        'section[data-purpose="sidebar"]',
        '[data-purpose="sidebar"]',
        'aside[data-purpose*="course-content"]',
        'section[data-purpose*="course-content"]'
    ];

    for (const selector of selectors) {
        const sidebar = document.querySelector(selector);

        if (
            sidebar &&
            sidebar.querySelector('input[data-purpose*="progress"]')
        ) {
            return sidebar;
        }
    }

    return null;
}

/*
 * Only find accordion buttons inside the sidebar.
 * Never click arbitrary aria-expanded buttons elsewhere.
 */
function getSidebarAccordionButtons(sidebar) {
    return Array.from(
        sidebar.querySelectorAll(
            'button.ud-accordion-panel-toggler, button[aria-expanded]'
        )
    );
}

async function expandSidebarSections(sidebar) {
    const buttons = getSidebarAccordionButtons(sidebar);
    const originallyCollapsed = [];

    for (const button of buttons) {
        if (
            !button.isConnected ||
            button.disabled ||
            button.getAttribute("aria-expanded") !== "false"
        ) {
            continue;
        }

        button.click();
        originallyCollapsed.push(button);

        await delay(180);
    }

    await delay(500);

    return originallyCollapsed;
}

async function restoreSidebarSections(buttons) {
    for (const button of buttons) {
        if (
            button.isConnected &&
            button.getAttribute("aria-expanded") === "true"
        ) {
            button.click();
            await delay(120);
        }
    }
}

/*
 * Only Udemy progress checkboxes in the curriculum sidebar.
 * Do not use every checkbox on the page.
 */
function getCompletedProgressControls(sidebar) {
    return Array.from(
        sidebar.querySelectorAll(
            'input[data-purpose*="progress"]:checked'
        )
    ).filter(input => {
        return (
            input.isConnected &&
            !input.disabled &&
            input.getAttribute("aria-disabled") !== "true"
        );
    });
}

async function resetSidebarProgress(sidebar) {
    let clickedCount = 0;
    let safetyLimit = 500;

    while (safetyLimit > 0) {
        const completed = getCompletedProgressControls(sidebar);

        if (completed.length === 0) {
            break;
        }

        const control = completed[0];

        if (
            !control.isConnected ||
            !control.checked ||
            control.disabled
        ) {
            safetyLimit--;
            await delay(150);
            continue;
        }

        /*
         * Use the actual progress control.
         * No video or page-layout manipulation.
         */
        control.click();

        clickedCount++;

        await delay(300);
        safetyLimit--;
    }

    return clickedCount;
}

async function resetCourse() {
    if (!isCoursePage()) {
        return {
            success: false,
            message: "Open a Udemy course player first."
        };
    }

    const sidebar = getCourseSidebar();

    if (!sidebar) {
        return {
            success: false,
            message:
                "Course Content sidebar or its progress controls were not found. Open the Course Content panel and try again."
        };
    }

    const originallyCollapsed =
        await expandSidebarSections(sidebar);

    let totalClicked = 0;

    try {
        totalClicked = await resetSidebarProgress(sidebar);

        // Allow Udemy to process progress changes.
        await delay(1200);

        const remaining =
            getCompletedProgressControls(sidebar).length;

        return {
            success: remaining === 0,
            reset: totalClicked,
            remaining,
            message: remaining === 0
                ? `${totalClicked} completed lecture control(s) were clicked. No enabled completed progress controls remain visible.`
                : `${totalClicked} lecture control(s) were clicked, but ${remaining} enabled completed progress control(s) remain. Some items may be restricted by Udemy.`
        };

    } finally {
        await restoreSidebarSections(originallyCollapsed);
    }
}

chrome.runtime.onMessage.addListener(
    (request, sender, sendResponse) => {

        if (request.action === "CHECK_COURSE") {
            const isCourse = isCoursePage();
            const heading = document.querySelector("h1");

            sendResponse({
                success: true,
                isCourse,
                title: heading
                    ? heading.innerText.trim()
                    : document.title
            });

            return;
        }

        if (request.action === "RESET_COURSE") {
            resetCourse()
                .then(sendResponse)
                .catch(error => {
                    sendResponse({
                        success: false,
                        message: error.message
                    });
                });

            return true;
        }
    }
);
