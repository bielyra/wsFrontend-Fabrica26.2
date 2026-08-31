import { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';

const BASE = 'https://overfast-api.tekrop.fr';

// A lista de /heroes traz key, name, portrait e role, mas nao traz description.
// A descricao so existe em /heroes/{key}, entao ela e buscada sob demanda, quando
// o heroi e selecionado, e guardada em cache para nao repetir o request.
export default function useHerois() {
  const [lista, setLista] = useState([]);
  const [detalhes, setDetalhes] = useState({});
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  // cache e requests em andamento ficam em ref: buscarDetalhe precisa consultar
  // os dois sem virar dependencia e sem recriar a funcao a cada render.
  const cache = useRef({});
  const pendentes = useRef(new Set());

  useEffect(() => {
    const controller = new AbortController();

    async function buscarLista() {
      try {
        const { data } = await axios.get(`${BASE}/heroes`, {
          signal: controller.signal,
        });
        setLista(data);
      } catch (error) {
        if (!axios.isCancel(error)) {
          setErro('Nao foi possivel carregar a lista de herois.');
        }
      } finally {
        if (!controller.signal.aborted) setCarregando(false);
      }
    }

    buscarLista();
    return () => controller.abort();
  }, []);

  const buscarDetalhe = useCallback(async (key) => {
    if (cache.current[key] || pendentes.current.has(key)) return;
    pendentes.current.add(key);

    try {
      const { data } = await axios.get(`${BASE}/heroes/${key}`);
      cache.current[key] = data;
      setDetalhes((atuais) => ({ ...atuais, [key]: data }));
    } catch {
      // a falha nao entra no cache, entao clicar de novo no heroi tenta outra vez
      setDetalhes((atuais) => ({
        ...atuais,
        [key]: { erro: 'Nao foi possivel carregar a descricao.' },
      }));
    } finally {
      pendentes.current.delete(key);
    }
  }, []);

  return { lista, detalhes, buscarDetalhe, carregando, erro };
}
