// Home page: all sections in order.
import Hero from '../components/Hero'
import Glance from '../components/Glance'
import Marquee from '../components/Marquee'
import About from '../components/About'
import Journey from '../components/Journey'
import Services from '../components/Services'
import Work from '../components/Work'
import Stack from '../components/Stack'
import Hobbies from '../components/Hobbies'
import Contact from '../components/Contact'

export default function Home() {
  return (<><Hero /><Glance /><Marquee /><About /><Journey /><Services /><Work /><Stack /><Hobbies /><Contact /></>)
}
