import { useState } from 'react'
import { Album } from './components/Album'
import { Beginning } from './components/Beginning'
import { Bookmark } from './components/Bookmark'
import { Cover } from './components/Cover'
import { Ending } from './components/Ending'
import { Letter } from './components/Letter'
import { LittleThings } from './components/LittleThings'
import { MusicToggle } from './components/MusicToggle'
import { scrollToId } from './lib/scroll'
import { usePauseOffscreen } from './lib/usePauseOffscreen'

export function App() {
  const [bookOpen, setBookOpen] = useState(false)
  usePauseOffscreen()

  return (
    <>
      <main>
        <Cover open={bookOpen} onOpen={() => setBookOpen(true)} />
        <Beginning />
        <Album />
        <LittleThings />
        <Letter />
        <Ending
          onReplay={() => {
            setBookOpen(false)
            scrollToId('cover')
          }}
        />
      </main>
      <Bookmark />
      <MusicToggle />
    </>
  )
}
