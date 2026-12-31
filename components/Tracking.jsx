import Script from "next/script";

/**
 * Loads the tracking codes saved in the dashboard. An ID in the wrong form is left out.
 * Nothing is counted in the preview of the dashboard, where the page sits in a frame.
 */
export function Tracking({ analytics, tagManager, pixel }) {
  const google = /^G-[A-Z0-9]{4,20}$/.test(analytics) && analytics;
  const manager = /^GTM-[A-Z0-9]{4,20}$/.test(tagManager) && tagManager;
  const meta = /^\d{6,20}$/.test(pixel) && pixel;
  return (
    <>
      {google && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${google}`} />
          <Script id="google-analytics">
            {`if(self===top){window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${google}");}`}
          </Script>
        </>
      )}
      {manager && (
        <Script id="tag-manager">
          {`if(self===top){window.dataLayer=window.dataLayer||[];dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtm.js?id=${manager}";document.head.append(s);}`}
        </Script>
      )}
      {meta && (
        <Script id="meta-pixel">
          {`if(self===top){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init","${meta}");fbq("track","PageView");}`}
        </Script>
      )}
    </>
  );
}
