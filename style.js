const pages = [
    { href: "Food%20Land%20and%20Money1.html", label: "Food Web" },
    { href: "Food%20Land%20and%20Money2.html", label: "Corporate Power" },
    { href: "Food%20Land%20and%20Money3.html", label: "System History" },
    { href: "Food%20Land%20and%20Money4.html", label: "Food Web Finance" },
    { href: "Food%20Land%20and%20Money5.html", label: "Corporate Concentration" },
    { href: "Food%20Land%20and%20Money6.html", label: "Transformation" },
    { href: "index.html.html", label: "Financial Complex Overview" }
];

const currentPage = decodeURIComponent(window.location.pathname.split("/").pop() || "index.html");
const navigation = document.createElement("nav");
navigation.className = "site-nav";
navigation.setAttribute("aria-label", "Main navigation");
navigation.innerHTML = `
    <a class="site-nav__brand" href="index.html">Food, Land &amp; Money</a>
    <div class="site-nav__links">
        ${pages.map(({ href, label }) => {
            const pagePath = decodeURIComponent(href);
            const current = pagePath === currentPage ? ' aria-current="page"' : "";
            return `<a href="${href}"${current}>${label}</a>`;
        }).join("")}
    </div>
`;

document.body.prepend(navigation);
