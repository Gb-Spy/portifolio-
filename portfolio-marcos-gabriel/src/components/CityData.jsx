import { usePopulation } from '../hooks/usePopulation';
import Button from './Button';
import Icon from './Icon';

const formatter = new Intl.NumberFormat('pt-BR');

export default function CityData() {
  const { status, population, retry } = usePopulation();
  return (
    <section className="city-data" aria-labelledby="cidade">
      <h2 id="cidade"><Icon name="pin" size={19} /> São Luís, Maranhão</h2>
      <div role="status" aria-atomic="true">
        {status === 'loading' && <p>Consultando o IBGE…</p>}
        {status === 'success' && <>
          <p className="population">{formatter.format(population)}</p>
          <p>habitantes no Censo 2022</p>
        </>}
        {status === 'error' && <p>A população não pôde ser carregada.</p>}
      </div>
      {status === 'error' && <Button className="my-2" onClick={retry}>Tentar de novo</Button>}
      <a className="text-link mt-3" href="https://www.ibge.gov.br/cidades-e-estados/ma/sao-luis.html">Fonte: IBGE <Icon name="upRight" size={15} /></a>
    </section>
  );
}
