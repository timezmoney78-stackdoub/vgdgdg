import { useEffect, useRef } from 'react';

function App() {
  const turnstileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Get redirect URL from query parameters
    const params = new URLSearchParams(window.location.search);
    const redirectUrl = params.get('redirect') || 'https://linkprotect.cudasvc.com/url?a=https%3a%2f%2flink.edgepilot.com%2fs%2f576c4385%2fIhAqw_fhqkalInlaVcXBlA%3fu%3dhttps%3a%2f%2fu59238932.ct.sendgrid.net%2fls%2fclick%3fupn%3du001.UOk9vkFnU66-2F12W2SeDZF6-2F4HgmJCerQhHD24HYFd5Zk-2B0eMpicr4MoB0hXAyuGjKXvfOP4edlkTlc6GkDyz1K0vY1qYoRYU1UOLxluijg5YsUIYGoJQaMOvB12jstJ8zle5bC48VO-2Ff9PNomaEVLP-2BeFt8e6o1pYqDnyphE3mhvTBuIqIzGchQogJlHxgqsgUi8TOOTGLfKVwDcVZYqcpj3ZCzgRmzkldb2AIS7-2FjbaGrBmcI5qaKl5hF0qYU2oDx6POmL-2BZmLvq2RhelXCD0zWslPZCXmi2lR7YX1pewQ-3Dhlch_WlmDWmHt4q7uPO-2BwfCICHrzV9fd5DSsqj-2B63yqBk1RYiNpSoBekoX-2BMpLgAi96kwetToTWC73tqLZjqlrJn83m-2F8SdlIS5xwk-2BRcMPs-2BTsFgpBaUuoP7O2Ky6kC5nnU0CRCJnJ1GFECtc17CO6PEDajQj2-2B3jN4iPAbBVH6FwBRbV0UbDjLBmXNNr7SgOVPHOr8kEDCeXZp8UOQuNuXYvBmIX3DqruPFRfI4DFketEaf3W1MkuR0rZOfO2g-2B1hxo-2FJ2TWeArUE1O8HHch-2FBDE7IueOFA72MQ2Q4oXA67yJYeYSAPZmwBj83og606K-2FRW2P-2BaKFmW1MBEj4hJ1jTCzt1XKRc-2FnpTirK89gXaRcNlpCqVavkxg-2FutkX4mBCYiKNI2IshO3g-2B3EGI0IVpMbULiaDGwRhJACEgAXtzp7qxiifb27PqVcIg3g3W54UZfteuI40oY7MTm3-2BCeh59aQj6IvdVW-2F2QZUNWl4y7ZTiER8Zlqt7WWvjx9EaE9y-2Fty1HUuVdr7eLYa-2F1qs6fVdmMKa6IEkv4HzYyPqTY8BbjG5R4TDGb13n1obERihL-2B2GDAeXZNYbp0uqM3IF-2BuO3E90nNh7kAH3fXV86n-2B8CQmT7OGG5EsuVVsCuPMakyauFR&c=E,1,_EUCHVutKLeGO0z_-kwatysuYCfcPn4dhZUWIQmFv4MsVdM4UY4Cmm-jOAOIyn4Eyw5ztMnUC8-U-zXmvpNx4lPG2rXD3xBuPq7m9670dUwdk4hOPEo,&typo=1';

    // Wait for Turnstile script to load and render widget
    const checkTurnstile = setInterval(() => {
      if ((window as any).turnstile && turnstileRef.current) {
        clearInterval(checkTurnstile);

        // Clear any existing widget
        turnstileRef.current.innerHTML = '';

        // Render the Turnstile widget
        (window as any).turnstile.render(turnstileRef.current, {
          sitekey: '0x4AAAAAABaeDHdwHVmJobfE',
          theme: 'dark',
          callback: (token: string) => {
            // Redirect on successful verification
            window.location.href = redirectUrl;
          },
        });
      }
    }, 100);

    return () => {
      clearInterval(checkTurnstile);
    };
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6 relative"
      style={{
        backgroundImage: 'radial-gradient(circle at 100% 0%, rgba(199,224,244,0.4) 0%, rgba(255,255,255,1) 40%)'
      }}
    >
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 text-center">
        <div className="mb-4 flex justify-center">
          <img
            src="https://download.logo.wine/logo/OneDrive/OneDrive-Logo.wine.png"
            alt="OneDrive Logo"
            className="h-20 w-auto"
          />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight">
          Security Verification
        </h1>

        <p className="text-base text-gray-600 mb-6 leading-relaxed">
          You can now safely continue to the Microsoft Login page to access your files.
        </p>

        <div className="flex justify-center">
          <div ref={turnstileRef}></div>
        </div>

        <div className="mt-4 text-sm text-gray-500">
          <p>Secure connection verified</p>
        </div>
      </div>

      <div className="absolute bottom-8 flex justify-center">
        <img
          src="https://aadcdn.msauth.net/shared/1.0/content/images/microsoft_logo_564db913a7fa0ca42727161c6d031bef.svg"
          alt="Microsoft"
          className="h-6"
        />
      </div>
    </div>
  );
}

export default App;
