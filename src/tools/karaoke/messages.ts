import type { SearchError } from "./searchSongs";

const searchFailed = "A busca não funcionou. Tente de novo ou cole o link do vídeo.";

export const searchErrorMessages: Record<SearchError, string> = {
  "search-unavailable": "A busca do YouTube atingiu o limite de hoje. Cole o link do vídeo.",
  "too-many-searches": "Muitas buscas em pouco tempo. Espere um minuto e tente de novo.",
  "search-failed": searchFailed,
  "invalid-query": searchFailed,
};

export const noResultsMessage = "Nenhum vídeo encontrado. Tente outro nome.";
export const invalidLinkMessage = "Este link não é de um vídeo do YouTube. Cole outro.";
export const playerNotLoadedMessage =
  "O player do YouTube não carregou. Verifique a internet e tente de novo.";

export function playerErrorMessage(code: number): string {
  if (code === 101 || code === 150) {
    return "Este vídeo não pode tocar fora do YouTube. Escolha outro.";
  }
  if (code === 100) return "Este vídeo não existe mais. Escolha outro.";
  return "O vídeo parou por um erro do YouTube. Tente de novo ou escolha outro.";
}
