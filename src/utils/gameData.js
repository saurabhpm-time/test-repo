export const GAME_CARDS = [
  {
    id: 'flip-coin',
    title: 'Flip a Coin',
    description: 'Animate a coin toss and get a quick Heads or Tails result.',
    icon: 'google-circles-communities',
    route: 'FlipCoin',
    accent: '#00ACC1',
    meta: 'Quick Luck',
  },
  {
    id: 'spin-bottle',
    title: 'Spin the Bottle',
    description: 'Spin a bottle with a smooth rotation and random direction.',
    icon: 'bottle-wine-outline',
    route: 'SpinBottle',
    accent: '#007C91',
    meta: 'Party Pick',
  },
  {
    id: 'guess-number',
    title: 'Guess the Number',
    description: 'Try to find the secret number between 1 and 100.',
    icon: 'numeric',
    route: 'GuessNumber',
    accent: '#4DD0E1',
    meta: 'Brain Tease',
  },
  {
    id: 'rock-paper-scissors',
    title: 'Rock Paper Scissors',
    description: 'Challenge the computer and see who wins the round.',
    icon: 'hand-back-right-outline',
    route: 'RockPaperScissors',
    accent: '#26C6DA',
    meta: 'Versus',
  },
];

export const RPS_CHOICES = [
  {
    key: 'rock',
    label: 'Rock',
    icon: 'hand-back-right',
  },
  {
    key: 'paper',
    label: 'Paper',
    icon: 'hand',
  },
  {
    key: 'scissors',
    label: 'Scissors',
    icon: 'content-cut',
  },
];
