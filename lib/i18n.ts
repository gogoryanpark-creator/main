export type SupportedLocale = 'ko' | 'en';

export type Messages = Record<string, string>;

export type LocaleMessages = Record<SupportedLocale, Messages>;

export const defaultLocale: SupportedLocale = 'ko';

export async function loadMessages(locale: SupportedLocale): Promise<Messages> {
  switch (locale) {
    case 'en':
      return (await import('../locales/en.json')).default as Messages;
    case 'ko':
    default:
      return (await import('../locales/ko.json')).default as Messages;
  }
}


