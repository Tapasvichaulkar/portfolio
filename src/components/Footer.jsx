export default function Footer({ dark }) {
  return (
    <footer className={`px-6 md:px-20 py-8 border-t flex flex-wrap items-center justify-between gap-2 transition-colors duration-300 ${
      dark ? 'border-gray-800' : 'border-gray-100'
    }`}>
      <span style={{ fontFamily: 'DM Serif Display, serif' }} className={`text-base ${dark ? 'text-white' : 'text-gray-900'}`}>
        Neelam G<span className="text-pink-500">.</span>
      </span>
      <span className={`text-xs ${dark ? 'text-white-600' : 'text-black-300'}`}>
        Designed &amp; built with care · {new Date().getFullYear()}
      </span>
    </footer>
  )
}
