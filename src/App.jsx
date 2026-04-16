import React from 'react';
import ProjectCard from './components/ProjectCard';
import './App.css';

function App() {
  const todosProjetos = [
    {
        titulo: "Podoguia",
        descricao: "Plataforma completa de guia de serviços de podologia.",
        link: "https://github.com/RosieGt/podoguia2",
        tech: "HTML, CSS, JS, Python, Django",
        tipo: "repo"
    },
    
    {
        titulo: "Automação Acadêmico",
        descricao: "Sistemas para automação de atividades na secretaria escolar.",
        link: "https://github.com/RosieGt/secprocess",
        tech: "Python, Django",
        tipo: "repo"
    },
    {
        titulo: "Leitor de QR Code",
        descricao: "Leitura rápida de códigos QR utilizando a câmera.",
        link: "https://github.com/RosieGt/leitorcod",
        tech: "JavaScript",
        tipo: "repo"
    },
    {
        titulo: "Iprocenter",
        descricao: "Assistência técnica de celulares e venda de produtos.",
        link: "https://rosiegt.github.io/iprocenter/",
        imagem: "ipro.jpg",
        tipo: "site"
    },
    {
        titulo: "Projeto Pizzas (Live)",
        descricao: "Versão publicada do projeto de pizzas.",
        link: "https://rosiegt.github.io/projetopizzas2/",
        imagem: "pizza.jpg",
        tipo: "site"
    },
  ];

  
  const sites = todosProjetos.filter(p => p.tipo === "site");
  const repos = todosProjetos.filter(p => p.tipo !== "site");

  return (
    <div className="App">
      <header>
        <nav>
          <h1>Rosirene Cruz</h1>
          <ul>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#sites">Sites</a></li>
            <li><a href="#repos">Repositórios</a></li>
          </ul>
        </nav>
      </header>

      <section id="sobre">
        <img src="/perfil.jpeg" alt="Foto de Rosirene Cruz" className="foto-perfil" />
        <h2>Sobre Mim</h2>
        <div className='sobre-texto'>
         <p>
            Sou Rosirene Cruz, tecnóloga em Sistemas para Internet e apaixonada por transformar ideias em soluções digitais. 
            Com uma base sólida em desenvolvimento Full Stack, atuo na criação de sites e sistemas utilizando 
            <strong> Python, Django, Node.js e React</strong>.
        </p>
        <p>
            Minha trajetória inclui a automação de processos em secretaria escolar, onde desenvolvi sistemas para otimizar fluxos de trabalho. 
            Domino ferramentas como <strong>HTML5, CSS3, JavaScript e Bootstrap</strong>, focando sempre em criar 
            interfaces responsivas e experiências funcionais.
        </p>
        </div>
      </section>

     
      <section id="sites">
        <h2>Sites Publicados</h2>
        <div className="grid-projetos">
          {sites.map((proj, index) => (
            <ProjectCard key={index} {...proj} />
          ))}
        </div>
      </section>

      
      <section id="repos">
        <h2>Repositórios no GitHub</h2>
        <div className="grid-projetos">
          {repos.map((proj, index) => (
            <ProjectCard key={index} {...proj} />
          ))}
        </div>
      </section>
     <footer>
        <p>&copy; 2024 Rosirene Cruz - Portfólio React</p>
      </footer>
    </div>
  );
}

export default App;