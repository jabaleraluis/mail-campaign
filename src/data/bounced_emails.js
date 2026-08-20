const rawBouncedEmails = [
  'lisadelarosa186@gmail.com',
  'javierarrega07@hotmail.com',
  'airolgcs@gmail.com',
  'issael_ml25@hotmail.com',
  'camaleones_saloon@hotmail.com',
  'jovanarojasvillalobos7@gmail.com',
  'elisacobarr@hotmail.com',
  'domy_58@gmail.com',
  'ara.2211@outlook.es',
  'alissonliaandazola@icloud.com',
  'anamtz171189@gmail.com',
  'bergamotaa01@hotmail.com',
  'Amisadaith@gmail.con',
  'izllana16@icloud.com',
  'anig.82@hotmail.com',
  'missemma02@gmail.com',
  'Red10.com@hotmail.com',
  'ivonmata22@outlook.con',
  'alo.pg@icloud.com',
  'coronaye032@gmail.com',
];

export const bouncedEmails = new Set(
  rawBouncedEmails.map((email) => email.trim().toLowerCase()),
);
