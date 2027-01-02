/* The only file to change before the page goes online.
   mailName + mailHost: the address the answers go to, in two parts so that collectors of addresses miss it.
   Example: pytania@example.org -> mailName: 'pytania', mailHost: 'example.org'
   As long as they are empty, the page says it is a trial version.
   responsible: who answers for the test and the data; stands only on the screen "Where your answers go".
   Empty: the page may go to acquaintances only, not to strangers.
   fullNameOnRequest: true adds "Write to this address and you'll get my full name." there.
   The keys and their numbers are written by make_key.py. eventsKey locks the life events
   once more, so that opening a birth form doesn't show them. */
var LRT_SETTINGS = {
  mailName: 'genjokodharma',
  mailHost: 'gmail.com',
  /* the address of the receiver, ending in /exec: with it the last button sends the message by itself. Empty: everybody sends the ready-made e-mail, as before */
  receiver: 'https://script.google.com/macros/s/AKfycbz3mpwWYoAYwr4-83jvR3DoVL-OshG6LjuSvjhy8tW3XBJEOocY4RJqbMf5IxRgT-Hy/exec',
  responsible: 'Mingmei',
  fullNameOnRequest: false,
  firstSentence: 'B',
  /* when people get their reading: 'now' (everybody right away) or 'after' (everybody afterwards) */
  reading: 'now',
  readings: {
    now: {
      first: { pl: 'Krótki odczyt dostaniesz mailem, zwykle w ciągu tygodnia. Nie wysyłamy go przy pytaniach o zdrowie, ciążę i zaginioną osobę. Gdy sprawa się rozstrzygnie, wróć i napisz, jak się skończyło, bez względu na to, co mówił odczyt.', en: 'Everybody who asks (except about health, pregnancy or a missing person) gets a short reading by e-mail, usually within a week. Once the matter is settled, come back and tell us how it ended, whatever the reading said.' },
      why: null,
      last: { pl: 'Krótki odczyt przyjdzie mailem, zwykle w ciągu tygodnia.', en: 'A short reading comes by e-mail, usually within a week.' },
      soon: { pl: 'To już niedługo, więc odczyt może przyjść za późno. I tak napisz, jak się skończyło, bo to liczy się tak samo.', en: 'That is soon, so the reading may come too late. Your report on how it ended counts all the same.' },
      told: null },
    after: {
      first: { pl: 'Krótki odczyt dostaniesz mailem, gdy napiszesz, jak się skończyło. Nie wysyłamy go przy pytaniach o zdrowie, ciążę i zaginioną osobę.', en: 'Everybody who asks (except about health, pregnancy or a missing person) gets a short reading by e-mail once they\'ve told us how it ended.' },
      why: { pl: 'Odczyt wysyłamy dopiero potem, żeby nie zmieniał tego, co się dzieje.', en: 'We send the reading only afterwards, so that it doesn\'t change what happens.' },
      last: { pl: 'Krótki odczyt przyjdzie mailem, gdy napiszesz, jak się skończyło.', en: 'A short reading comes by e-mail once you\'ve told us how it ended.' },
      told: { pl: 'Teraz przygotujemy Twój odczyt.', en: 'We\'ll prepare your reading now.' } }
  },
  publicKey: 'BEVFxVDx1eUqReOvg7z1/z8TzNVu2zWcFzQSl/0zvBH2OQJR1eUxuSffowYhIrffrwqdsppGFPGlwTqUXISIiW4=',
  keyNumber: '53bea1e4',
  eventsKey: 'BNfASy8blTbci8zPuIpCk9LtKrjFR9fyh5Fd00Dzlzdg/fzqgUCYCfGRRnRTPyJmf+U2L6bspbtv6aGbdidv3Sg=',
  eventsKeyNumber: '9e71d56c'
};
