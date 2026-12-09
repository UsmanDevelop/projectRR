import { useState } from 'react'
import { siteContent as c } from './content'
import Backdrop from './components/Backdrop'
import {
  BirthdayScreen,
  ChooseScreen,
  GiftScreen,
  LetterScreen,
  LoveScreen,
  MemoriesScreen,
  MissScreen,
  ValentineScreen,
  WhyScreen,
} from './screens'
import './App.css'

export default function App() {
  const [screen, setScreen] = useState('gift')
  const [visited, setVisited] = useState([])

  const openPenguin = (id) => {
    setVisited((v) => (v.includes(id) ? v : [...v, id]))
    setScreen(id)
  }

  // Where "next penguin" leads — falls through to the finale once all are opened
  const nextPenguin = (currentId) => {
    const seen = new Set([...visited, currentId])
    return c.penguins.find((p) => !seen.has(p.id))?.id ?? 'miss'
  }

  const goNext = (currentId) => {
    const next = nextPenguin(currentId)
    if (next === 'miss') setScreen('miss')
    else openPenguin(next)
  }

  const replay = () => {
    setVisited([])
    setScreen('gift')
  }

  let view
  switch (screen) {
    case 'gift':
      view = <GiftScreen onYes={() => setScreen('birthday')} onNo={() => setScreen('why')} />
      break
    case 'why':
      view = <WhyScreen onRetry={() => setScreen('gift')} />
      break
    case 'birthday':
      view = <BirthdayScreen onNext={() => setScreen('choose')} />
      break
    case 'choose':
      view = (
        <ChooseScreen
          visited={visited}
          onChoose={openPenguin}
          onFinale={() => setScreen('miss')}
        />
      )
      break
    case 'letter':
      view = (
        <LetterScreen
          onBack={() => setScreen('choose')}
          onNext={() => goNext('letter')}
          nextIsFinale={nextPenguin('letter') === 'miss'}
        />
      )
      break
    case 'memories':
      view = (
        <MemoriesScreen
          onBack={() => setScreen('choose')}
          onNext={() => goNext('memories')}
          nextIsFinale={nextPenguin('memories') === 'miss'}
        />
      )
      break
    case 'valentine':
      view = (
        <ValentineScreen
          onBack={() => setScreen('choose')}
          onNext={() => goNext('valentine')}
          nextIsFinale={nextPenguin('valentine') === 'miss'}
        />
      )
      break
    case 'miss':
      view = <MissScreen onNext={() => setScreen('love')} />
      break
    case 'love':
      view = <LoveScreen onReplay={replay} />
      break
    default:
      view = null
  }

  return (
    <div className="app">
      {screen === 'why' ? null : <Backdrop />}
      <main className="stage" key={screen}>
        {view}
      </main>
    </div>
  )
}

