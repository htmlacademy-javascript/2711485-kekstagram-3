import { getRandomElements, getRandomNumber } from './util';

import {
  USER_NAME,
  COMMENT_LIST,
  PHOTO_COUNT,
  LIKES_MIN,
  LIKES_MAX,
  AVATAR_MIN,
  AVATAR_MAX,
  MESSAGE_COUNT_MIN,
  MESSAGE_COUNT_MAX,
  COMMENT_COUNT_MIN,
  COMMENT_COUNT_MAX,
  PHOTO_DESCRIPTIONS,
} from './data.js';

const createIdGenerator = () => {
  let lastGeneratedId = 0;

  return () => {
    lastGeneratedId += 1;
    return lastGeneratedId;
  };
};

const generateCommentId = createIdGenerator();

const createMessage = () => {
  const messageCount = getRandomNumber(MESSAGE_COUNT_MIN, MESSAGE_COUNT_MAX);
  const messages = getRandomElements (COMMENT_LIST, messageCount);

  return messages.join(' ');
};

const createComment = () => ({
  id: generateCommentId(),
  avatar: `img/avatar-${getRandomNumber(AVATAR_MIN, AVATAR_MAX)}.svg`,
  message: createMessage(),
  name: getRandomElements(USER_NAME),
});

const createPhoto = (index) => ({
  id: index,
  url: `photos/${index}.jpg`,
  description: getRandomElements(PHOTO_DESCRIPTIONS),
  likes: getRandomNumber(LIKES_MIN, LIKES_MAX),
  comments: Array.from(
    { length: getRandomNumber(COMMENT_COUNT_MIN, COMMENT_COUNT_MAX) },
    createComment,
  ),
});

const getPhotos = () => Array.from(
  { length: PHOTO_COUNT },
  (_, photoIndex) => createPhoto(photoIndex + 1),
);

export { getPhotos };
