const USER_NAME = [
'Катя',
'Света',
'Иван',
'Элина',
'Виталий',
'Максим',
'Василий',
'Петр',
'Анна',
'Александр',
'Арсений',
'Марина',
'Ксения',
'Валерий',
];
const PHOTO_QUANTITY = 25;
const LIKES_MIN;
const LIKES_MAX;
const AVATAR
const COMMENT_LIST = [
Всё отлично!
В целом всё неплохо. Но не всё.
Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.
Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.
Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.
Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!

];

const PHOTO_DESCRIPTION = [
'Закат над морем',
'Улыбка ребёнка',
'Осенний лес',
'Городской пейзаж',
'Звёздное небо',
'Весенний сад',
'Горный пейзаж',
'Морской берег',
'Летний день',
'Зимний город',
'Речной пейзаж',
'Пустынный простор',
'Осенняя аллея',
'Весеннее поле',
'Летний пляж',
'Зимний лес',
'Горный ручей',
'Морской прибой',
'Городской закат',
'Звёздная ночь',
'Весенний парк',
'Осенний город',
'Летний вечер',
'Зимний рассвет',
'Горный пик'
];



  const getRandomInteger = (a, b) => {
  const lower = Math.ceil(Math.min(Math.abs(a), Math.abs(b)));
  const upper = Math.floor(Math.max(Math.abs(a), Math.abs(b)));
  const result = Math.random() * (upper - lower + 1) + lower;
  return Math.floor(result);

};

function createRandomId(a, b) {
const previousValues = [];
return function () {
  let currentValue = getRandomInteger(a,b);
  while (previousValues.includes(currentValue)) {
    currentValue = getRandomInteger(a, b);
}
previousValues.push(currentValue);
return currentValue;
};

const createUserComment = () => {
  const randomNameIndex = gerRandomInteger(0, userName.length -1);
  const randomMessageIndex = getRandomInteger(0, commentsList.length -1);
  const getRandomNessage = createRandomId(1,100);
  const getRandomAvatar = createRandomId(1,6)
}

