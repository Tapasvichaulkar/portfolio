
export default function Footer({ dark }) {
  return (
    <footer
      className={`px-6 md:px-20 py-8 border-t flex flex-wrap items-center justify-between gap-3 transition-colors duration-300 ${
        dark ? 'border-gray-800' : 'border-gray-100'
      }`}
    >
      {/* Logo */}
      <span
        style={{ fontFamily: 'DM Serif Display, serif' }}
        className={`text-base tracking-wide ${
          dark ? 'text-white' : 'text-gray-900'
        }`}
      >
        Tapasvi<span className="text-pink-500">.</span>
      </span>

      {/* Text */}
      <span
        className={`text-xs md:text-sm ${
          dark ? 'text-gray-400' : 'text-gray-500'
        }`}
      >
        Designed &amp; Built with ❤️ using React & Tailwind CSS ·{' '}
        {new Date().getFullYear()}
      </span>
    </footer>
  )
}

