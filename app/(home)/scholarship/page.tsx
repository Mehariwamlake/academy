import React from 'react';

function page() {
  return (
    <div className='min-h-[calc(100vh-80px)] md:min-h-screen flex items-center justify-center flex-col bg-gradient-to-b from-gray-100 to-gray-300 dark:from-gray-800 dark:to-gray-900 p-6'>
      <div className='text-center bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8 max-w-2xl'>
        <h1 className='font-bold text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-gray-800 dark:text-white mb-4'>
          Scholarship
        </h1>
        <p className='text-gray-600 dark:text-gray-300 md:text-lg'>
          The scholarship application is now closed. Stay updated with the latest announcements and information from our community.
        </p>
      </div>
    </div>
  );
}

export default page;
