const LengthString = (string, maxLength) => string.length <= maxLength;

LengthString('проверяемая строка', 20);
LengthString('проверяемая строка', 18);
LengthString('проверяемая строка', 10);


const isPalindrome = (string) => {
  const cleaned = string.replaceAll(' ', '').toLowerCase();
  const reversed = cleaned.split('').reverse().join('');
  return cleaned === reversed;
};


isPalindrome('топот');
isPalindrome('ДовОд');
isPalindrome('Кекс');
isPalindrome('Лёша на полке клопа нашёл ');
