const browserName = /Edg(?:A|iOS)?\//.test(navigator.userAgent) ? 'Edge'
  : /Firefox|FxiOS/.test(navigator.userAgent) ? 'Firefox' : 'Chrome';
const stores = {
  "Chrome": "https://chromewebstore.google.com/detail/eye-exercises-vision-care/jnmmnipcjejnofidackkaghkddddhaml",
  "Firefox": "https://addons.mozilla.org/en-US/firefox/addon/meditize/",
  "Edge": "https://microsoftedge.microsoft.com/addons/detail/eye-exercises-vision-ca/mccdcepoinaajejjcleamiomkjofhphk"
};
const install = document.querySelector('.nav-install');
install.href = stores[browserName];
install.querySelector('img').src = '/img/nav-' + browserName + '.png';
install.querySelector('span').textContent = 'Add to ' + browserName;
install.title = {Chrome:'Open Chrome Web Store', Firefox:'Open Firefox Add-ons', Edge:'Open Microsoft Edge Add-ons'}[browserName];
const supportInstall = document.querySelector('.actions .button[data-install]');
if (supportInstall) {
  supportInstall.href = install.href;
  supportInstall.textContent = install.textContent;
}

const productMenu = document.querySelector('.product-menu');
const productSummary = productMenu.querySelector('summary');
const siteHeader = document.querySelector('.site-header');
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--header-offset', siteHeader.offsetHeight + 'px');
}).observe(siteHeader);

productMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    productMenu.open = false;
  });
});

document.addEventListener('click', event => {
  if (productMenu.open && !productMenu.contains(event.target)) productMenu.open = false;
});

productMenu.addEventListener('focusout', event => {
  if (event.relatedTarget && !productMenu.contains(event.relatedTarget)) productMenu.open = false;
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && productMenu.open) {
    productMenu.open = false;
    productSummary.focus();
  }
});

const menuToggle = siteHeader.querySelector('.menu-toggle');
const siteNav = siteHeader.querySelector('nav');
const languageMenu = siteHeader.querySelector('.language');
function setMobileMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  siteNav.classList.toggle('mobile-open', open);
  if (!open) productMenu.open = false;
  if (open && languageMenu) languageMenu.open = false;
}
menuToggle.addEventListener('click', () => setMobileMenu(!siteNav.classList.contains('mobile-open')));
matchMedia('(max-width:1150px)').addEventListener('change', () => setMobileMenu(false));
languageMenu?.addEventListener('toggle', () => {
  if (languageMenu.open) setMobileMenu(false);
});
function closeOutsideMenus(event) {
  if (!siteNav.contains(event.target) && !menuToggle.contains(event.target)) setMobileMenu(false);
  if (languageMenu && !languageMenu.contains(event.target)) languageMenu.open = false;
}
document.addEventListener('click', closeOutsideMenus);
document.addEventListener('focusin', closeOutsideMenus);
siteNav.addEventListener('click', event => {
  if (event.target.closest('a')) setMobileMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (languageMenu?.open) {
    languageMenu.open = false;
    languageMenu.querySelector('summary').focus();
  } else if (siteNav.classList.contains('mobile-open')) {
    setMobileMenu(false);
    menuToggle.focus();
  }
});
