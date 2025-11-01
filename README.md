# 📚 Top Front-end Books

Um projeto web que exibe uma coleção dos melhores livros sobre desenvolvimento front-end, utilizando Tailwind CSS para estilização moderna e responsiva.

## 📋 Sobre o Projeto

Este projeto consiste em uma página web que consome uma API pública para exibir informações sobre livros de desenvolvimento front-end. A interface foi desenvolvida com foco em simplicidade, modernidade e responsividade, ideal para desenvolvedores iniciantes.

## ✨ Funcionalidades

- **Exibição de Livros**: Carrega dinamicamente uma lista de livros de uma API externa
- **Design Responsivo**: Interface adaptável para diferentes tamanhos de tela (mobile, tablet, desktop)
- **Cards Interativos**: Cards com efeitos de hover e animações suaves
- **Navegação**: Menu de navegação fixo para acesso rápido às seções
- **Links Externos**: Integração com Casa do Código para mais informações sobre os livros

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica da página
- **JavaScript (Vanilla)**: Lógica para consumo de API e manipulação do DOM
- **Tailwind CSS**: Framework CSS utility-first para estilização moderna
- **Fetch API**: Para consumo de dados da API REST

## 📁 Estrutura do Projeto

```
CP06/
│
├── index.html          # Estrutura HTML da página
├── app.js              # Lógica JavaScript para carregar os livros
└── README.md           # Documentação do projeto
```

## 🚀 Como Usar

1. **Clone ou baixe o projeto**
   ```bash
   git clone [url-do-repositorio]
   cd CP06
   ```

2. **Abra o projeto**
   - Simplesmente abra o arquivo `index.html` em um navegador web moderno
   - Ou use um servidor local (recomendado):
     ```bash
     # Com Python
     python -m http.server 8000
     
     # Com Node.js (http-server)
     npx http-server
     ```

3. **Acesse no navegador**
   - Se usou servidor local: `http://localhost:8000`
   - Se abriu direto: Abra o arquivo `index.html`

## 📡 API Utilizada

O projeto consome dados da seguinte API:

**Endpoint:**
```
https://raw.githubusercontent.com/prof-lucassilva/api-books/main/livros.json
```

**Estrutura dos dados:**
```json
{
  "id": 1,
  "titulo": "Nome do Livro",
  "imagem": "URL da imagem",
  "resumo": "Descrição do livro"
}
```

## 🎨 Recursos de Design

### Design Responsivo
- **Mobile First**: Layout otimizado para dispositivos móveis
- **Breakpoints Tailwind**:
  - Mobile: `grid-cols-1` (1 coluna)
  - Tablet: `md:grid-cols-2` (2 colunas)
  - Desktop: `lg:grid-cols-3` (3 colunas)

### Componentes Visuais

#### Header
- Navegação fixa com sombra
- Layout flex responsivo
- Links com efeito hover

#### Cards de Livros
- Background branco com sombra
- Efeito de elevação no hover (`hover:-translate-y-2`)
- Transições suaves (`transition-all duration-300`)
- Imagens com altura fixa e object-fit
- Botão "Ver mais" estilizado

#### Seções
- Seção "Sobre" com card centralizado
- Seção "Livros" com grid responsivo
- Seção "Contato" com informações de contato

## 🔧 Recursos Implementados

✅ **Design Responsivo**: Layout adaptável a diferentes tamanhos de tela  
✅ **Cards**: Cards estilizados com Tailwind CSS  
✅ **Tipografia**: Hierarquia clara com tamanhos e pesos de fonte definidos  
✅ **Transformações**: Efeitos de hover com transformações CSS  
✅ **Animações**: Transições suaves em elementos interativos  
✅ **Alinhamentos**: Layout centralizado e bem espaçado  

## 📱 Seções da Página

1. **Header**: Cabeçalho com título e menu de navegação
2. **Sobre**: Descrição da coleção de livros
3. **Livros**: Grid com cards dos livros carregados da API
4. **Contato**: Informações de contato e links externos

## 🔗 Links Externos

- **Casa do Código**: [Livros de Front-end](https://www.casadocodigo.com.br/collections/livros-de-front-end)
- **API de Livros**: [GitHub - API Books](https://raw.githubusercontent.com/prof-lucassilva/api-books/main/livros.json)

## 🐛 Tratamento de Erros

O projeto inclui tratamento básico de erros:
- Exibe mensagem de erro caso a API não responda
- Log de erros no console para debug

## 📝 Licença

Este projeto é educacional e está disponível para fins de aprendizado.

## 👨‍💻 Autor

Desenvolvido como parte de um projeto educacional focado em desenvolvimento front-end.

## 🤝 Contribuindo

Sugestões e melhorias são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

---

**Nota**: Este projeto foi desenvolvido com foco em simplicidade e didática, ideal para desenvolvedores iniciantes aprenderem conceitos de consumo de API, estilização com Tailwind CSS e desenvolvimento web responsivo.

