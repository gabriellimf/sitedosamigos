const accents = /[\u0300-\u036f]/g;

export function withKaraoke(text: string): string {
  const hasKaraoke = /\bkaraoke\b/i.test(text.normalize("NFD").replace(accents, ""));
  return hasKaraoke ? text : `${text} karaoke`;
}
