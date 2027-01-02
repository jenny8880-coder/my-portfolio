import localFont from 'next/font/local';

// Poppins, used by the Kemtai and Selected work pages only
export const poppins = localFont({
  src: [
    { path: '../../app/fonts/poppins-400.woff2', weight: '400' },
    { path: '../../app/fonts/poppins-500.woff2', weight: '500' },
    { path: '../../app/fonts/poppins-600.woff2', weight: '600' },
    { path: '../../app/fonts/poppins-700.woff2', weight: '700' },
  ],
});
