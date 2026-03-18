import {RPS_CHOICES} from './gameData';

export const randomInteger = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export const randomChoice = values =>
  values[Math.floor(Math.random() * values.length)];

export const getBottleDirection = angle => {
  const normalizedAngle = ((angle % 360) + 360) % 360;
  const directions = [
    'North',
    'North-East',
    'East',
    'South-East',
    'South',
    'South-West',
    'West',
    'North-West',
  ];
  const index = Math.round(normalizedAngle / 45) % directions.length;
  return {
    angle: normalizedAngle,
    label: directions[index],
  };
};

export const decideRpsWinner = userChoice => {
  const computerChoice = randomChoice(RPS_CHOICES);
  const outcomes = {
    rock: {rock: 'Draw', paper: 'Lose', scissors: 'Win'},
    paper: {rock: 'Win', paper: 'Draw', scissors: 'Lose'},
    scissors: {rock: 'Lose', paper: 'Win', scissors: 'Draw'},
  };

  return {
    computerChoice,
    result: outcomes[userChoice.key][computerChoice.key],
  };
};
