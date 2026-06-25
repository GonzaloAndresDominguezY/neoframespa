// Carga fragmentos HTML reutilizables como el navbar y el footer.
const loadFragment = async (selector, url) => {
    const element = document.querySelector(selector);
    if (!element) return;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`No se pudo cargar ${url}`);
        const html = await response.text();
        element.innerHTML = html;
    } catch (error) {
        console.error(error);
    }
};

window.addEventListener('DOMContentLoaded', () => {
    loadFragment('#navbar-placeholder', 'pages/navbar.html');
    loadFragment('#footer-placeholder', 'pages/footer.html');
});
