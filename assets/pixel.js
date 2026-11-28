// Meta Pixel for pocketvjpro.customtools.app (pixel 1653811559382380).
// PageView on every page. A click on any App Store link also sends
// AppStoreClick (custom) and Lead (standard), with the link's ct tag,
// so Meta can count and optimize for App Store clicks.
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1653811559382380');
fbq('track', 'PageView');
document.addEventListener('click', function (event) {
  var link = event.target.closest ? event.target.closest('a[href*="apps.apple.com"]') : null;
  if (!link) return;
  var ct = '';
  try { ct = new URL(link.href).searchParams.get('ct') || ''; } catch (e) {}
  fbq('trackCustom', 'AppStoreClick', { ct: ct, app: 'Pocket VJ Pro' });
  fbq('track', 'Lead', { content_name: 'Pocket VJ Pro App Store', content_category: ct });
});
