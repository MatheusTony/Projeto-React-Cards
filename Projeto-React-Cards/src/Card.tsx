import React from 'react';
import type { CardData } from './data';

interface CardProps {
  data: CardData;
}

const Card: React.FC<CardProps> = ({ data }) => {
  return (
    <div className="card-item card-principal">
      {data.imagemUrl && <img src={data.imagemUrl} alt={`Foto de ${data.nome}`} className="card-image" />}
      <h2>{data.nome}</h2>
      <p>Idade: {data.idade}</p>
      <p>Cidade: {data.cidade}</p>
      <p>
        GitHub: <a href={data.github} target="_blank" rel="noopener noreferrer">{data.github}</a>
      </p>
    </div>
  );
};

export default Card;