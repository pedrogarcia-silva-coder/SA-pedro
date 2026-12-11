export default function CardIndicador({ titulo, valor, cor }) {
  return (
    <div className="card-indicador">
      <span className="indicador-titulo">
        {titulo}
      </span>

      <strong
        className="indicador-valor"
        style={{ color: cor }}
      >
        {valor}
      </strong>
    </div>
  );
}