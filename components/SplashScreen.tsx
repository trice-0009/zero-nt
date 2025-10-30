import React from 'react';

const SplashScreen: React.FC = () => {
  // This is a publicly hosted version of the image provided by the user.
  const splashImageUrl = 'https://i.ibb.co/d2CgQfP/zero-net-splash.png';
  // A red background color sampled from the image to create a seamless look.
  const splashBackgroundColor = '#d52027';

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center z-50 overflow-hidden"
      style={{ backgroundColor: splashBackgroundColor }}
    >
      <img 
        src={splashImageUrl}
        alt="Zero Net loading screen" 
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export default SplashScreen;
