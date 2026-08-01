// ===============================
// Smooth Scroll Navigation
// ===============================

const links = document.querySelectorAll("nav a");

links.forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});

// ===============================
// Active Navigation Link
// ===============================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    links.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ===============================
// Navbar Background on Scroll
// ===============================

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(15,23,42,0.95)";

    } else {

        navbar.style.background = "rgba(15,23,42,0.75)";

    }

});

// ===============================
// Certificate Popup
// ===============================

const modal = document.getElementById("certificateModal");
const modalImage = document.getElementById("certificateImage");
const certTitle = document.getElementById("certTitle");
const certIssuer = document.getElementById("certIssuer");
const certDate = document.getElementById("certDate");
const certDescription = document.getElementById("certDescription");

const certificateCards = document.querySelectorAll(".certificate-card");

certificateCards.forEach(card => {
    card.addEventListener("click", () => {
        const title = card.dataset.title;
        const issuer = card.dataset.issuer;
        const date = card.dataset.date;
        const description = card.dataset.description;
        const imageSrc = card.querySelector("img").src;
        openCertificate(imageSrc, title, issuer, date, description);
    });
});

function openCertificate(imageSrc, title, issuer, date, description) {
    modal.style.display = "block";
    modalImage.src = imageSrc;
    certTitle.textContent = title;
    certIssuer.textContent = `Issued by: ${issuer}`;
    certDate.textContent = `Date: ${date}`;
    certDescription.textContent = description;
}

function closeCertificate() {
    modal.style.display = "none";
}

// Close when clicking outside content
window.onclick = function (event) {
    if (event.target === modal) {
        closeCertificate();
    }
};

// Close using ESC key

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeCertificate();
    }
});

// ===============================
// Theme Toggle
// ===============================

const themeBtn = document.getElementById("themeToggle");

function setDarkMode(enable = null) {
    const isDark = enable !== null ? enable : document.body.classList.contains("dark-mode") === false;
    document.body.classList.toggle("dark-mode", isDark);
    themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    localStorage.setItem("theme", isDark ? "dark" : "light");
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    setDarkMode(true);
}

themeBtn.addEventListener("click", () => {
    setDarkMode();
});

const downloadResumeBtn = document.getElementById("downloadResumeBtn");

if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener("click", () => {
        const resumeText = `Srika Murugesh
Software Developer | Full Stack & AI Enthusiast

Contact
Email: srikamurugesh@gmail.com
Phone: +91 8807434799
LinkedIn: https://www.linkedin.com/in/srika-murugesh-232182346/
GitHub: https://github.com/msrika

Education
Kongu Engineering College - B.Tech Artificial Intelligence & Data Science
Trinity Academy - Higher Secondary

Skills
Java, Python, C, HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, AI/ML, Data Preprocessing, Model Deployment

Projects
- Charity Donation Platform: MERN donation platform with campaign management
- Early Identification of Neurodivergence for Girls: awareness web app with age-specific questionnaires
- Smart Footstep Energy Harvesting System: piezoelectric energy conversion prototype

Certifications
- Oracle Cloud Certified
- NVIDIA Deep Learning`;

        const blob = new Blob([resumeText], { type: "text/plain" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "Srika-Resume.txt";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    });
}
