// Automatically activate a PDF link when its file is published.
// The filenames are specified in each HTML element's data-file attribute.

async function activatePDF(placeholder) {
    const file = placeholder.dataset.file;

    try {
        const response = await fetch(file, {
            method: "HEAD",
            cache: "no-cache"
        });

        const contentType = response.headers.get("content-type") || "";

        if (!response.ok || !contentType.includes("application/pdf")) {
            return;
        }

        const link = document.createElement("a");
        link.href = file;
        link.textContent = "View PDF ↓";
        link.target = "_blank";
        link.rel = "noopener";
        placeholder.replaceWith(link);
    } catch (error) {
        // Keep the coming-soon message if the file is not available.
    }
}

// Local file previews do not support HTTP checks; use GitHub Pages or a local server.
if (window.location.protocol !== "file:") {
    const placeholders = document.querySelectorAll("[data-file]");
    placeholders.forEach(activatePDF);
}
