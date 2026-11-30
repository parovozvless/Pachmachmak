const predictions = [
  'Через 4 минуты один носок вспомнит, где оставил свою пару.',
  'В соседней галактике только что изобрели квадратное колесо. Оно работает.',
  'Ваш холодильник знает секрет. Но пока не готов его обсуждать.',
  'В 16:42 тень от табуретки получит повышение.',
  'Сегодня отличный день, чтобы назвать камень Геннадием.',
  'Где-то чайник уже третий раз пытается позвонить в техподдержку.',
  'Уровень случайности достиг отметки «ну это уже слишком».',
  'Один голубь смотрит на вас и делает вид, что вы знакомы.',
  'Завтра будет вчера, если смотреть календарь под правильным углом.',
  'На Луне обнаружили следы очень уверенного тапка.',
  'Ваше следующее важное решение будет принято печеньем.',
  'Система обнаружила смысл. Он оказался рекламным баннером.'
];

const clock = document.getElementById('clock');
const button = document.getElementById('randomButton');
const text = document.getElementById('predictionText');
const number = document.getElementById('predictionNumber');
const count = document.getElementById('clickCount');
let generated = 0;
let lastIndex = -1;

function updateClock() {
  const now = new Date();
  clock.textContent = [now.getHours(), now.getMinutes(), now.getSeconds()]
    .map(value => String(value).padStart(2, '0')).join(':');
}

button.addEventListener('click', () => {
  let nextIndex;
  do {
    nextIndex = Math.floor(Math.random() * predictions.length);
  } while (nextIndex === lastIndex && predictions.length > 1);
  lastIndex = nextIndex;
  generated += 1;
  text.animate(
    [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
    { duration: 280, easing: 'ease-out' }
  );
  text.textContent = predictions[nextIndex];
  number.textContent = String(generated).padStart(3, '0');
  count.textContent = generated;
  button.querySelector('span:first-child').textContent = 'ЕЩЁ ОДНО СОБЫТИЕ';
});

updateClock();
setInterval(updateClock, 1000);
