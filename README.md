📌 Hub Site
📖 Visão Geral

O Hub Site é um projeto web desenvolvido para centralizar atalhos e links importantes em um único local, funcionando como uma página inicial personalizada (home/hub).
O objetivo é oferecer acesso rápido, persistência de dados no navegador e uma interface simples, ideal para produtividade diária.

O projeto foi pensado para funcionar 100% no front-end, sem necessidade de backend ou banco de dados externo.

🎯 Objetivo do Projeto

Centralizar links e atalhos úteis

Manter os dados salvos entre sessões do navegador

Oferecer uma base simples para evolução (PWA, extensão ou dashboard)

Servir como projeto prático para estudos de HTML, CSS e JavaScript

🚀 Funcionalidades

✔️ Página hub com atalhos personalizados
✔️ Persistência de dados usando LocalStorage
✔️ Interface leve e rápida
✔️ Funciona offline após carregamento
✔️ Estrutura preparada para virar extensão ou PWA

🧠 Arquitetura e Conceitos Utilizados

Front-end puro (sem frameworks)

Manipulação do DOM

Armazenamento local com localStorage

Organização básica de arquivos

Separação de responsabilidades (estrutura, estilo e comportamento)

🛠️ Tecnologias Utilizadas
Tecnologia	Finalidade
HTML5	Estrutura da aplicação
CSS3	Estilização e layout
JavaScript	Lógica e interatividade
JSON	Configurações e manifesto
📁 Estrutura do Projeto
hub-site/
├── index.html          # Página principal do hub
├── manifest.json       # Manifesto do projeto (base para PWA/extensão)
├── css/
│   └── style.css       # Estilos globais
├── js/
│   └── script.js       # Lógica principal
└── assets/
    └── icons/          # Ícones e imagens do projeto


Estrutura organizada para facilitar manutenção e expansão futura.

▶️ Como Executar o Projeto
🔹 Executar localmente

Clone o repositório:

git clone https://github.com/Js07f/hub-site.git


Acesse a pasta:

cd hub-site


Abra o arquivo index.html no navegador.

💾 Persistência de Dados

Os dados dos atalhos são armazenados diretamente no navegador utilizando LocalStorage, o que garante que:

Os links continuam salvos após fechar o navegador

Não é necessário login

Não há dependência de servidor

📌 Possíveis Evoluções

🔐 Sistema de login

🌐 Sincronização em nuvem

📱 Transformar em PWA

🧩 Converter em extensão do navegador

🎨 Temas personalizáveis

🔍 Busca por atalhos

🧪 Testes

Atualmente o projeto não possui testes automatizados.
Por se tratar de um projeto educacional/front-end puro, os testes são feitos manualmente via navegador.

🤝 Contribuição

Contribuições são bem-vindas.

Faça um fork do projeto

Crie uma branch:

git checkout -b feature/nova-feature


Commit:

git commit -m "feat: adiciona nova funcionalidade"


Push e abra um Pull Request

📄 Licença

Este projeto está sob a licença MIT, permitindo uso, modificação e distribuição livre.

👤 Autor

Js (JS)
