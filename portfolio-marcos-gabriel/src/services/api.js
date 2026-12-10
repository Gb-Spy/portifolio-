const censoUrl = 'https://servicodados.ibge.gov.br/api/v3/agregados/4714/periodos/2022/variaveis/93?localidades=N6%5B2111300%5D';
const ano = '2022';
const municipio = '2111300';

export async function fetchPopulation(signal) {
  const response = await fetch(censoUrl, { signal });
  if (!response.ok) throw new Error(`IBGE retornou HTTP ${response.status}`);

  const data = await response.json();
  const series = data?.[0]?.resultados?.[0]?.series;
  const record = Array.isArray(series) ? series.find(entry => entry.localidade?.id === municipio) : null;
  const population = Number(record?.serie?.[ano]);

  if (!Number.isSafeInteger(population) || population < 1) {
    throw new Error('O IBGE não retornou a população de São Luís.');
  }

  return population;
}
