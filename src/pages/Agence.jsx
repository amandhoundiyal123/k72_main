import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { useRef } from 'react'
import SiteFooter from '../components/common/SiteFooter'

gsap.registerPlugin(ScrollTrigger)

const teamMembers = [
  { name: 'Carl Godbout', role: 'Directeur principal', image: 'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg' },
  { name: 'Camille Brière', role: 'Conceptrice-rédactrice', image: 'https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg' },
  { name: 'Stéphanie Brunelle', role: 'Conseillère principale', image: 'https://k72.ca/uploads/teamMembers/Steph_480x640-480x640.jpg' },
  { name: 'Pierre-Luc Paiement', role: 'VPP et directeur général', image: 'https://k72.ca/uploads/teamMembers/Pierre-Luc_480x640-480x640.jpg' },
  { name: 'Mélanie Laviolette', role: 'Directrice artistique', image: 'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg' },
  { name: 'Michèle Riendeau', role: 'Directrice de la stratégie', image: 'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg' },
  { name: 'Meggie Lavoie', role: 'Directrice conseil', image: 'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg' },
  { name: 'Olivier Duclos', role: 'Directeur artistique', image: 'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg' },
]

const expertise = ['Stratégie', 'Publicité', 'Branding', 'Design', 'Contenu']

const agencyNotes = [
  'Nos projets_ naissent dans l’humilité, grandissent dans la curiosité et vivent grâce à la créativité sous toutes ses formes.',
  'Notre création_ bouillonne dans un environnement où le talent a le goût d’exploser. Où on se sent libre d’être la meilleure version de soi-même.',
  'Notre culture_ c’est l’ouverture aux autres. Point. Tout l’équipage participe à bâtir une agence dont on est fiers.',
]

const featuredProjects = [
  {
    title: 'Opto-Réseau',
    subtitle: 'On vous voit comme personne',
    image: 'https://k72.ca/uploads/caseStudies/Opto/menu_opto-640x290.jpg',
  },
  {
    title: 'Lamajeure',
    subtitle: 'Lamajeure',
    image: 'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/menu_lamajeure-640x290.jpg',
  },
  {
    title: 'Lassonde',
    subtitle: 'Fruité',
    image: 'https://k72.ca/uploads/caseStudies/LASSONDE_FRUITE/Lassonde_MenuThumbnail_640x290-640x290.jpg',
  },
]

const Agence = () => {
  const imageDivRef = useRef(null)
  const imageRef = useRef(null)

  const imageArray = teamMembers.map((member) => member.image)

  useGSAP(() => {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        start: 'top 28%',
        end: 'top -70%',
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: 'transform',
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {
          const imageIndex = elem.progress < 1
            ? Math.floor(elem.progress * imageArray.length)
            : imageArray.length - 1

          if (imageRef.current) imageRef.current.src = imageArray[imageIndex]
        },
      },
    })
  }, [])

  return (
    <div className='bg-[#f3f0ea] text-black min-h-screen'>
      <div id='page1' className='py-1 relative'>
        <div ref={imageDivRef} className='absolute overflow-hidden lg:h-[20vw] h-[30vw] lg:rounded-3xl rounded-xl lg:w-[15vw] w-[25vw] lg:top-96 -top-80 lg:left-[30vw] left-[30vw]'>
          <img ref={imageRef} className='h-full object-cover w-full' src={imageArray[0]} alt='Team member' />
        </div>
        <div className='relative font-[font2]'>
          <div className='lg:mt-[55vh] mt-[30vh]'>
            <h1 className='text-[20vw] text-center uppercase leading-[18vw]'>Soixan7e <br />Douze</h1>
          </div>
          <div className='lg:pl-[40%] lg:mt-20 mt-4 p-3'>
            <p className='lg:text-6xl text-xl leading-tight'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
          </div>
        </div>
      </div>

      <section className='px-3 lg:px-5 pt-20 lg:pt-32'>
        <div className='grid lg:grid-cols-[0.7fr_1.3fr] gap-10 border-t border-black/20 pt-8 lg:pt-12'>
          <h2 className='font-[font2] text-3xl lg:text-5xl uppercase'>Expertise</h2>
          <div className='grid sm:grid-cols-2 lg:grid-cols-5 gap-4'>
            {expertise.map((item) => (
              <div key={item} className='border border-black/20 rounded-full px-5 py-4 text-center font-[font1] text-lg lg:text-xl'>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='px-3 lg:px-5 py-20 lg:py-32'>
        <div className='grid lg:grid-cols-3 gap-8 lg:gap-10'>
          {agencyNotes.map((text) => (
            <div key={text} className='min-h-56 border-t border-black/20 pt-6'>
              <p className='font-[font1] text-xl lg:text-3xl leading-tight'>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className='px-3 lg:px-5 pb-20 lg:pb-28'>
        <div className='border-t border-black/20 pt-8 lg:pt-12'>
          <h2 className='font-[font2] text-4xl lg:text-7xl uppercase'>Notre équipe</h2>
          <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 lg:mt-12'>
            {teamMembers.map((member) => (
              <article key={member.name} className='group'>
                <div className='overflow-hidden rounded-[28px] bg-black/5 aspect-[3/4]'>
                  <img className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]' src={member.image} alt={member.name} />
                </div>
                <div className='mt-3'>
                  <p className='font-[font2] text-2xl lg:text-3xl leading-none'>{member.name}</p>
                  <p className='font-[font1] text-sm lg:text-base mt-2 opacity-70'>{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className='px-3 lg:px-5 pb-12 lg:pb-20'>
        <div className='border-t border-black/20 pt-8 lg:pt-12 flex items-center justify-between gap-6 flex-wrap'>
          <h2 className='font-[font2] text-3xl lg:text-6xl uppercase'>Voir tous les projets</h2>
          <p className='font-[font1] text-sm lg:text-base uppercase tracking-[0.2em]'>Sélection récente</p>
        </div>
        <div className='grid lg:grid-cols-3 gap-4 mt-8'>
          {featuredProjects.map((project) => (
            <div key={project.title} className='rounded-[30px] overflow-hidden bg-black text-white relative min-h-[320px]'>
              <img className='absolute inset-0 h-full w-full object-cover opacity-75' src={project.image} alt={project.title} />
              <div className='relative z-10 h-full flex flex-col justify-end p-6 lg:p-8 bg-gradient-to-t from-black/80 via-black/10 to-transparent'>
                <h3 className='font-[font2] text-3xl lg:text-5xl uppercase'>{project.title}</h3>
                <p className='font-[font1] mt-2 text-base lg:text-lg'>{project.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}

export default Agence
