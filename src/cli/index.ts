#!/usr/bin/env node

import { MailBinturong } from '../modules/MailBinturong';
import { HttpTransport } from '../transports/HttpTransport';
import { ConsoleLogger } from '../loggers/ConsoleLogger';
import * as readlineSync from 'readline-sync';
import { readMails } from '../modules/readMails';
import { filterMails } from '../modules/filterMails';

const mailer = new MailBinturong({
  transport: new HttpTransport(),
  logger: new ConsoleLogger(),
});

async function main() {
  console.log('🦝 Добро пожаловать в silkin-mail-binturong!');
  while (true) {
    console.log('\nВыберите действие:');
    console.log('1. Отправить письмо');
    console.log('2. Прочитать письма из папки');
    console.log('3. Поиск писем по отправителю');
    console.log('0. Выход');
    const choice = readlineSync.question('> ');

    if (choice === '1') {
      const to = readlineSync.questionEMail('Кому: ');
      const subject = readlineSync.question('Тема: ');
      const body = readlineSync.question('Текст письма: ');
      const result = await mailer.send(to, subject, body);
      console.log('Результат:', result);
    } else if (choice === '2') {
      const dir = readlineSync.question('Папка с письмами: ');
      try {
        const mails = readMails(dir);
        console.log('Письма:');
        mails.forEach((mail, i) => {
          console.log(`--- #${i + 1} ---`);
          console.log('От:', mail.from);
          console.log('Кому:', mail.to);
          console.log('Тема:', mail.subject);
          console.log('Текст:', mail.body);
        });
      } catch (e) {
        const err = e instanceof Error ? e : new Error(String(e));
        console.error('Ошибка:', err.message);
      }
    } else if (choice === '3') {
      const dir = readlineSync.question('Папка с письмами: ');
      const sender = readlineSync.questionEMail('Фильтр по отправителю (email): ');
      try {
        const mails = readMails(dir);
        const filtered = filterMails(mails, mail => mail.from === sender);
        console.log(`Найдено писем: ${filtered.length}`);
        filtered.forEach((mail, i) => {
          console.log(`--- #${i + 1} ---`);
          console.log('От:', mail.from);
          console.log('Кому:', mail.to);
          console.log('Тема:', mail.subject);
          console.log('Текст:', mail.body);
        });
      } catch (e) {
        const err = e instanceof Error ? e : new Error(String(e));
        console.error('Ошибка:', err.message);
      }
    } else if (choice === '0') {
      console.log('До свидания!');
      break;
    } else {
      console.log('Неизвестная команда.');
    }
  }
}

main().catch(console.error);
