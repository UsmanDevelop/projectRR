import { useMemo, useState } from 'react'
import { siteContent as c } from './content'
import { useTypewriter } from './hooks/useTypewriter'
import Penguin, { PenguinCrying } from './components/Penguin'
import PenguinPeek from './components/PenguinPeek'
import Polaroid from './components/Polaroid'
import Confetti from './components/Confetti'
import DodgeButton from './components/DodgeButton'
import { Balloon, Heart, Sparkle, Squiggle } from './components/Doodles'

function ScreenNav({ onBack, onNext, nextIsFinale }) {
  return (
    <div className="screen-nav">
      <button type="button" className="btn btn--ghost btn--small" onClick={onBack}>
        ← back to the penguins
      </button>
      {onNext ? (
        <button type="button" className="btn btn--coral btn--small" onClick={onNext}>
          {nextIsFinale ? 'one last thing 💌' : 'next penguin →'}
        </button>
      ) : null}
    </div>
  )
}

export function GiftScreen({ onYes, onNo }) {
  return (
    <section className="screen gift-screen">
      <p className="kicker">{c.gift.kicker}</p>
      <h1 className="display">{c.gift.question}</h1>

      <div className="gift-penguin">
        <Penguin variant={0} />
      </div>

      <div className="btn-row">
        <button type="button" className="btn btn--coral" onClick={onYes}>
          {c.gift.yes}
        </button>
        <DodgeButton className="btn btn--ghost" onClick={onNo}>
          {c.gift.no}
        </DodgeButton>
      </div>
    </section>
  )
}

export function WhyScreen({ onRetry }) {
  return (
    <section className="screen why-screen">
      <h1 className="display">{c.gift.noTitle}</h1>
      <p className="sub">{c.gift.noSubtitle}</p>
      <Penguin variant={1} className="why-penguin" withGift={false} />
      <PenguinCrying className="why-cry" withGift={false} />
      <button type="button" className="btn btn--coral" onClick={onRetry}>
        {c.gift.retry}
      </button>
    </section>
  )
}

export function BirthdayScreen({ onNext }) {
  return (
    <section className="screen birthday-screen">
      <Confetti count={46} />
      <h1 className="display display--xl birthday-title">
        {c.birthday.title.map((word) => (
          <span key={word}>{word}</span>
        ))}
        <span className="birthday-name">{c.recipient}</span>
      </h1>

      <div className="birthday-art">
        <PenguinPeek />
        <Sparkle className="doodle bs1" />
        <Sparkle className="doodle bs2" />
        <Heart className="doodle bh1" />
      </div>

      <p className="sub">{c.birthday.message}</p>
      <button type="button" className="btn btn--coral" onClick={onNext}>
        {c.birthday.cta} <span aria-hidden="true">→</span>
      </button>
    </section>
  )
}

export function ChooseScreen({ visited, onChoose, onFinale }) {
  const allVisited = visited.length >= c.penguins.length

  return (
    <section className="screen choose-screen">
      <h1 className="display">{c.choose.title}</h1>
      <Squiggle className="squiggle" />
      <p className="sub">{c.choose.subtitle}</p>

      <div className="penguin-row">
        {c.penguins.map((p, i) => {
          const isVisited = visited.includes(p.id)
          return (
            <button
              key={p.id}
              type="button"
              className={`penguin-choice${isVisited ? ' is-visited' : ''}`}
              onClick={() => onChoose(p.id)}
              aria-label={`Open ${p.label}`}
            >
              {isVisited ? (
                <span className="penguin-badge" aria-hidden="true">
                  ♡
                </span>
              ) : null}
              <Penguin variant={i} />
              <span className="penguin-label">{isVisited ? 'opened ♡' : p.label}</span>
            </button>
          )
        })}
      </div>

      {allVisited ? (
        <div className="finale-wrap">
          <button type="button" className="btn btn--ink" onClick={onFinale}>
            {c.choose.finaleCta}
          </button>
        </div>
      ) : null}
    </section>
  )
}

export function LetterScreen({ onBack, onNext, nextIsFinale }) {
  const l = c.letter
  const blocks = useMemo(
    () => [...l.paragraphs, `${l.signature},\n${c.sender}`],
    [l],
  )
  const { typed, done, finish } = useTypewriter(blocks)
  const activeBlock = done
    ? -1
    : typed.findIndex((text, i) => text.length < blocks[i].length)

  const typedLine = (i) => (
    <>
      {typed[i]}
      {activeBlock === i ? <span className="type-caret" aria-hidden="true" /> : null}
    </>
  )

  return (
    <section className="screen letter-screen">
      <article
        className={`letter-card${done ? '' : ' is-typing'}`}
        onClick={finish}
        title={done ? undefined : 'Click to finish the letter'}
      >
        <span className="washi washi--top" aria-hidden="true" />
        <span className="washi washi--corner" aria-hidden="true" />
        <h1 className="display display--md">{l.title}</h1>

        <div className="letter-inner">
          <Polaroid src={l.photo} caption="you, probably" rotate={2} className="letter-polaroid" />
          <div className="letter-body">
            {l.paragraphs.map((paragraph, i) => (
              <p key={i}>
                <span className="type-ghost" aria-hidden="true">
                  {paragraph}
                </span>
                <span className="type-live">{typedLine(i)}</span>
              </p>
            ))}
            <p className="letter-sign">
              <span className="type-ghost" aria-hidden="true">
                {blocks[blocks.length - 1]}
              </span>
              <span className="type-live">{typedLine(blocks.length - 1)}</span>
            </p>
          </div>
        </div>

        <Heart className="doodle letter-doodle" />
      </article>
      <ScreenNav onBack={onBack} onNext={onNext} nextIsFinale={nextIsFinale} />
    </section>
  )
}

export function MemoriesScreen({ onBack, onNext, nextIsFinale }) {
  const m = c.memories

  return (
    <section className="screen memories-screen">
      <h1 className="display display--md">{m.title}</h1>
      <p className="sub">{m.subtitle}</p>

      <div className="memory-board">
        {m.items.map((item, i) => (
          <Polaroid
            key={i}
            src={item.photo}
            caption={item.caption}
            rotate={item.rotate ?? 0}
            delay={0.2 + i * 0.35}
          />
        ))}
        <Balloon className="doodle memory-balloon" />
        <Heart className="doodle memory-heart" />
        <Sparkle className="doodle memory-sparkle" />
      </div>

      <ScreenNav onBack={onBack} onNext={onNext} nextIsFinale={nextIsFinale} />
    </section>
  )
}

export function ValentineScreen({ onBack, onNext, nextIsFinale }) {
  const [answered, setAnswered] = useState(false)
  const v = c.valentine

  return (
    <section className="screen valentine-screen">
      <h1 className="display display--md">{answered ? v.answeredTitle : v.title}</h1>

      <div className="valentine-photo">
        <Polaroid
          src={answered ? v.answeredPhoto || v.photo : v.photo}
          caption={answered ? v.answeredCaption || v.caption : v.caption}
          rotate={-3}
        />
        <Heart className="doodle valentine-heart" />
        <Heart className="doodle valentine-heart h2" />
      </div>

      <p className="sub">{answered ? v.answeredText : v.subtitle}</p>

      {answered ? null : (
        <div className="btn-row">
          <button type="button" className="btn btn--coral" onClick={() => setAnswered(true)}>
            {v.yes}
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => setAnswered(true)}>
            {v.altYes}
          </button>
        </div>
      )}

      <ScreenNav onBack={onBack} onNext={onNext} nextIsFinale={nextIsFinale} />
    </section>
  )
}

export function MissScreen({ onNext }) {
  return (
    <section className="screen miss-screen">
      <div className="miss-card">
        <span className="washi washi--top" aria-hidden="true" />
        <h1 className="display display--md">{c.miss.title}</h1>
        <p className="miss-sub">{c.miss.subtitle}</p>

        <div className="miss-art">
          <Penguin variant={2} />
          <Balloon className="doodle miss-balloon" />
        </div>

        <p className="sub">{c.miss.text}</p>
        <button type="button" className="btn btn--coral" onClick={onNext}>
          {c.miss.cta}
        </button>
      </div>
    </section>
  )
}

export function LoveScreen({ onReplay }) {
  const l = c.love

  return (
    <section className="screen love-screen">
      <Confetti count={34} />
      <div className="love-card">
        <div className="love-hearts" aria-hidden="true">
          <Heart />
          <Heart />
          <Heart />
        </div>
        <h1 className="love-title">{l.title}</h1>
        <p className="love-text">{l.text.replace('{recipient}', c.recipient)}</p>
        <p className="love-sign">{l.sign.replace('{sender}', c.sender)}</p>
      </div>
      <button type="button" className="btn btn--ghost btn--small" onClick={onReplay}>
        {l.replay} ↺
      </button>
    </section>
  )
}
