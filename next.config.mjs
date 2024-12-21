/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
      
      remotePatterns: [
        { hostname: 'utfs.io'},
        { hostname: 'images.pexels.com'},
        
        {
          protocol: 'https',
          hostname: 'img.clerk.com',
          port: '',
          pathname: '/*',
        },
        {
          protocol: 'https',
          hostname: 'images.unsplash.com',
          port: '',
          pathname: '/*',
        },
        {
          protocol: 'https',
          hostname: 'ui-avatars.com',
          port: '',
          pathname: '/*',
        },
        {
          protocol: 'https',
          hostname: 'plus.unsplash.com',
          port: '',
          pathname: '/*',
        },
        {
          protocol: 'https',
          hostname: 'images.pexels.com',
          port: '',
          pathname: '/*',
        },
        
      
      ]
    }
  };
  
  export default nextConfig;
  