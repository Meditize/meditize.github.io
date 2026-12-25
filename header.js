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
