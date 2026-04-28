import React from 'react'

const socialLinks = [
  { label: 'Facebook', short: 'FB', href: 'https://www.facebook.com/' },
  { label: 'Instagram', short: 'IG', href: 'https://www.instagram.com/' },
  { label: 'Linkedin', short: 'IN', href: 'https://www.linkedin.com/' },
  { label: 'Behance', short: 'BE', href: 'https://www.behance.net/' },
]

const footerLinks = [
  'Politique de confidentialité',
  'Avis de confidentialité',
  'Rapport éthique',
  'Options de consentement',
]

const SiteFooter = ({ light = false }) => {
  const textClass = light ? 'text-white border-white/30' : 'text-black border-black/20'

  return (
    <footer className={`px-3 lg:px-5 py-10 lg:py-16 ${textClass}`}>
      <div className='grid lg:grid-cols-[1.2fr_1fr_1fr] gap-10 border-t pt-8'>
        <div>
          <p className='font-[font2] text-3xl lg:text-6xl uppercase leading-[0.9]'>Contact</p>
          <p className='mt-4 max-w-md text-sm lg:text-base leading-relaxed font-[font1]'>
            K72 construit des marques influentes avec une direction claire, une création forte et une exécution précise.
          </p>
        </div>

        <div className='space-y-3 font-[font1] text-sm lg:text-base'>
          <p className='uppercase tracking-wide opacity-70'>Montréal_ 22:30:24</p>
          {footerLinks.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>

        <div className='grid grid-cols-2 gap-3 font-[font1] text-sm lg:text-base'>
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target='_blank'
              rel='noreferrer'
              className='flex items-center justify-between border-b pb-2'
            >
              <span>{item.label}</span>
              <span>{item.short}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
