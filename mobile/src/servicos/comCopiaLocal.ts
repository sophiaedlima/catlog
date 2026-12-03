import { ErroDeRede } from '../dados/api';

export interface Resultado<T> {
  dados: T;
  daCopiaLocal: boolean;
}

/** Busca na API e guarda a resposta. Sem conexão, devolve a última cópia salva no celular. */
export async function comCopiaLocal<T>(
  buscar: () => Promise<T>,
  salvar: (dados: T) => Promise<void>,
  lerCopia: () => Promise<T | null>,
): Promise<Resultado<T>> {
  try {
    const dados = await buscar();
    try {
      await salvar(dados);
    } catch (falhaAoGuardar) {
      // A cópia local é só reserva para quando faltar internet: se não der para guardar agora, a tela mostra
      // mesmo assim o que veio da API, em vez de um erro (D12).
      console.warn('Não foi possível guardar a cópia local', falhaAoGuardar);
    }
    return { dados, daCopiaLocal: false };
  } catch (erro) {
    if (erro instanceof ErroDeRede) {
      const copia = await lerCopia();
      if (copia !== null) {
        return { dados: copia, daCopiaLocal: true };
      }
    }
    throw erro;
  }
}
