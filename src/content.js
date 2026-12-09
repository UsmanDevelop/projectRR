// ─────────────────────────────────────────────────────────────
//  ✏️  EDIT EVERYTHING HERE — every word on the site lives here.
// ─────────────────────────────────────────────────────────────
//
//  📷  TO ADD YOUR PHOTOS
//  1. Drop the image files into  src/assets/photos/
//  2. Uncomment the matching import lines below.
//  3. Replace `null` with the imported name, e.g.  photo: letterPhoto
//
// import letterPhoto from './assets/photos/letter.jpg'
import letterPhoto from './assets/photos/RR1.jpeg'
import valentinePhoto from './assets/photos/justYou.jpeg'
import favouriteView from './assets/photos/myFavView.jpeg'
import yourLaugh from './assets/photos/favouriteView.jpeg'
import bestMoment from './assets/photos/bestMoment.jpeg'
import oneMoreCoffee from './assets/photos/oneMoreCoffee.jpeg'
import knewIt from './assets/photos/knewIt.jpeg'
// import memory1 from './assets/photos/memory-1.jpg'
// import memory2 from './assets/photos/memory-2.jpg'
// import memory3 from './assets/photos/memory-3.jpg'
// import memory4 from './assets/photos/memory-4.jpg'
// import valentinePhoto from './assets/photos/valentine.jpg'

export const siteContent = {
  recipient: 'رباب رحمان',
  sender: 'Usman',

  gift: {
    kicker: 'a little something, just for you',
    question: 'Pls accept the gift',
    yes: 'Yes',
    no: 'No',
    noTitle: 'Why did you click no?',
    noSubtitle: 'That button has never worked. Try the other one.',
    retry: 'Try again',
  },

  birthday: {
    title: ['Happy', 'Birthday'],
    message:
      'I wrapped my whole heart into this little corner of the internet. There are a few more things hiding here for you…',
    cta: "There's more for you",
  },

  choose: {
    title: 'Choose a Penguin',
    subtitle: 'Each one has something special to say',
    finaleCta: 'Okay… one last thing 💌',
  },

  penguins: [
    { id: 'letter', label: 'a letter' },
    { id: 'memories', label: 'our memories' },
    { id: 'valentine', label: 'a question' },
  ],

  letter: {
    title: 'A little letter',
    photo: letterPhoto, // ← letterPhoto
    paragraphs: [
      'To my favourite person — 💗',
      'Happiest Birthday, Cutieeeeee! 🎂🥳 I hope this year brought you endless happiness, peaceful mornings 🌸, good coffee ☕, beautiful little moments ✨, and everything your heart has been wishing for 💖.',
      'I made you a whole website because a simple card just wasn’t enough to express everything I wanted to say 💌. So here’s a little something to remind you how special you are and how deeply you are loved, today and always 🫂💕.',
      'You are the bestesssttttt! 🥰 Ap bohot pyaaryyy ho mereee, aur hameshhaaaa mere rehnaaa 🫂💗. I hope you never forget how much you mean to me and how lucky I feel to have you ✨.',
      'There are three things I’ll never get tired of: your adorable laugh 😄, your blunt jokes 😂, and YOU 💖. Hamesha asy hi rehnaaaa Cutieee! 🥺💕',
    ],
    signature: 'Yours, always',
  },

  memories: {
    title: 'Our little museum',
    subtitle: 'A few moments I keep replaying.',
    items: [
      { photo: bestMoment, caption: 'best moment', rotate: -5 }, // ← memory1
      { photo: yourLaugh, caption: 'your laugh, on repeat', rotate: 3 }, // ← memory2
      { photo: oneMoreCoffee, caption: 'one more coffee?', rotate: -2 }, // ← memory3
      { photo: favouriteView, caption: 'my favourite view', rotate: 4 }, // ← memory4
    ],
  },

  valentine: {
    title: 'Will you be mine?',
    photo: valentinePhoto,
    caption: 'just you',
    subtitle: 'No pressure. (Okay, a little pressure.)',
    yes: 'Yes',
    altYes: 'Obviously, yes',
    answeredTitle: 'I knew it 💗',
    answeredText: 'Best answer. I’m keeping you.',
    answeredPhoto: knewIt,
    answeredCaption: 'YOU’RE THE BEST',
  },

  miss: {
    title: 'I made this for you',
    subtitle: 'because I miss you',
    text: 'More than I let on. Come find me soon?',
    cta: 'one more page 💌',
  },

  love: {
    title: 'The Most Beautiful',
    text: 'Happy birthday, {recipient}. That’s it — that’s the whole website.',
    sign: 'made with love by {sender}',
    replay: 'play it again',
  },
}
