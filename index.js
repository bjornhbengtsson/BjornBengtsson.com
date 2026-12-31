import { data } from "./data.js";
import { shopLinks, inquiryEmail } from "./shop.js";

class GalleryItem {
    constructor(filename, title, info, verse) {
        const container = document.createElement("div");
        container.className = "GALLERYITEM"
        const img = document.createElement("img");
        img.src = `GALLERY_IMAGES/${filename}`;
        const titleElement = document.createElement("h2");
        titleElement.textContent = title
        const infoElement = document.createElement("h4");
        infoElement.textContent = info;
        let verseElement;
        if (verse) {
            verseElement = document.createElement("h3");
            verseElement.textContent = verse;
        }
        container.appendChild(img);
        container.appendChild(titleElement);
        if (verse) {
            container.appendChild(verseElement);
        }
        container.appendChild(infoElement);
        const shopUrl = shopLinks[filename];
        if (shopUrl) {
            const buyLink = document.createElement("a");
            buyLink.className = "BUYPRINT";
            buyLink.href = shopUrl;
            buyLink.textContent = "Buy print";
            buyLink.setAttribute("aria-label", `Buy a print of ${title}`);
            container.appendChild(buyLink);
            const inquireLink = document.createElement("a");
            inquireLink.className = "BUYPRINT";
            inquireLink.href = `mailto:${inquiryEmail}?subject=${encodeURIComponent(`Original painting: ${title}`)}`;
            inquireLink.textContent = "Inquire about original";
            inquireLink.setAttribute("aria-label", `Inquire about the original of ${title}`);
            container.appendChild(inquireLink);
        }
        document.getElementById("GALLERY").appendChild(container);
    }
}

const realGalleryItems = [];

for (const galleryItem of data) {
    const [filename, info, verse] = galleryItem;
    let title;
    if (filename.endsWith(".jpeg")) {
        title = filename.slice(0, -5);
    } else if (filename.endsWith(".jpg")) {
        title = filename.slice(0, -4);
    } else {
        title = "Oops! No Title."
    }
    const newGalleryItem = new GalleryItem(filename, title, info, verse);
};
