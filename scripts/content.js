
console.log("Udemy Course Reset loaded.");

const delay = (ms) =>
    new Promise(resolve => setTimeout(resolve, ms));

function isCoursePage() {
    return window.location.pathname.startsWith("/course/");
}

function getCurriculumRoot() {
    const candidates = [
        '[data-purpose="course-content"]',
        '[data-purpose="curriculum-panel"]',
        'main'
    ];

    for (const selector of candidates) {
        const element = document.querySelector(selector);

        if (
            element &&
            element.querySelector('input[type="checkbox"]')
        ) {
            return element;
        }
    }

    return document;
}

function getSectionButtons(root) {
    return Array.from(
        root.querySelectorAll('button[aria-expanded]')
    );
}

async function expandSections(root) {
    const buttons = getSectionButtons(root);
    const expandedByUs = [];

    for (const button of buttons) {
        if (
            button.isConnected &&
            button.getAttribute("aria-expanded") === "false"
        ) {
            button.click();
            expandedByUs.push(button);
            await delay(250);
        }
    }

    await delay(500);

    return expandedByUs;
}

async function collapseSections(buttons) {
    for (const button of buttons) {
        if (
            button.isConnected &&
            button.getAttribute("aria-expanded") === "true"
        ) {
            button.click();
            await delay(150);
        }
    }
}

function getCheckedLectureCheckboxes(root) {
    return Array.from(
        root.querySelectorAll(
            'li input[type="checkbox"]:checked, input[type="checkbox"]:checked'
        )
    ).filter(checkbox => {
        return (
            checkbox.isConnected &&
            !checkbox.disabled &&
            checkbox.getAttribute("aria-disabled") !== "true"
        );
    });
}

async function resetCourse() {
    if (!isCoursePage()) {
        return {
            success: false,
            message: "Open a Udemy course player first."
        };
    }

    const root = getCurriculumRoot();

    const expandedSections = await expandSections(root);

    const checkboxes = getCheckedLectureCheckboxes(root);

    if (checkboxes.length === 0) {
        await collapseSections(expandedSections);

        return {
            success: false,
            message:
                "No completed lecture checkboxes were found. " +
                "Make sure Course Content is open and the lectures are visible. " +
                "This course may use a different Udemy interface."
        };
    }

    let attempted = 0;

    for (const checkbox of checkboxes) {
        if (!checkbox.isConnected || !checkbox.checked) {
            continue;
        }

        checkbox.click();
        attempted++;

        await delay(250);
    }

    await delay(1000);

    const remaining = getCheckedLectureCheckboxes(root).length;

    await collapseSections(expandedSections);

    return {
        success: attempted > 0,
        message:
            `${attempted} completed lecture checkbox(es) were clicked. ` +
            `${remaining} checked checkbox(es) remain visible. ` +
            "Please verify the course progress on Udemy."
    };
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
