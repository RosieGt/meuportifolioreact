import React from 'react';

function ProjectCard({ titulo, descricao, link, imagem, tipo }) {
  return (
    <div className={`projeto-card ${tipo === 'repo' ? 'repo-card' : ''}`}>
      {imagem && <img src={imagem} alt={titulo} className="capa-projeto" />}
      <div className="projeto-info">
        <h3>{titulo}</h3>
        <p>{descricao}</p>
        <a href={link} target="_blank" rel="noreferrer" className="botao">
          {tipo === 'site' ? 'Ver Site' : 'Ver GitHub'}
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;