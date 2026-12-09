// "View resume" button: opens the PDF (or link) from profile.resume in a new tab.
import { profile } from '../data/profile'
import Magnetic from './Magnetic'

export default function ResumeButton() {
  return <Magnetic href={profile.resume} external>View resume</Magnetic>
}
