import { Component, signal } from '@angular/core';
import { ModalProjeto } from './modal-projeto/modal-projeto';

interface Projeto{
  titulo: string;
  descricao: string;
  urlImagem: string;
  urlRepositorio: string;
  tecnologias: string[];
}

@Component({
  imports: [ModalProjeto],
  selector: 'app-projetos',
  templateUrl: './projetos.html',
})

export class Projetos {
  public readonly projetosSelecionado = signal<Projeto | undefined>(undefined);

  public readonly projetos: Projeto[] = [

    {
      titulo: 'PontoBarber',
      urlImagem: '?',
      urlRepositorio: 'https://github.com/buenoIago/PontoBarber',
      tecnologias: [
        'Angular',
        'TypeScript',
        'C#',
        '.NET 10',
        'PostgreSQL',
        'Entity Framework Core'
      ],
      descricao: `Sistema web para gerenciamento de barbearias, com agendamento online, controle de profissionais, serviços e horários disponíveis. Possui autenticação por perfil, gerenciamento multiempresa e integração entre frontend e API REST.`,
    },
    {
      titulo: 'Gerador de Certificados Online',
      descricao: 'A aplicação permite cadastrar cursos e alunos, gerar certificados em lote de forma assíncrona e acompanhar o processamento dos certificados. O projeto utiliza autenticação JWT, persistência relacional e mensageria para organizar o fluxo de geração e download dos arquivos.',
      urlImagem: '?',
      urlRepositorio: 'https://github.com/GuardioesCodigo/GeradorDeCertificados',
      tecnologias: [
        'C#',
        '.NET 10',
        'Entity Framework',
        'ASP .NET CORE',
        'MassTransit',
        'RabbitMQ',
        'SQL Server'
      ]
    },
    {
      titulo: 'Controle De Bar',
      urlImagem: '?',
      urlRepositorio: 'https://github.com/GuardioesCodigo/ControleDeBar',
      tecnologias: [
        'C#',
        '.NET 10',
        'Entity Framework',
        'ASP.NET Core',
        'SQL Srver',
        'Azure',
        'GitHub Actions',
      ],
      descricao: `Sistema web para gerenciamento de bares, desenvolvido em C# e .NET com POO e arquitetura em 3 camadas. Utiliza Entity Framework para persistência de dados, autenticação e validações, testes unitários, de integração e E2E com Playwright, GitHub Actions para CI/CD, além de publicação da aplicação e banco de dados em nuvem.`,
    },
  ];

}
