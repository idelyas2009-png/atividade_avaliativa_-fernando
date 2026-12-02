# Relatório de Entrega — Portal de Turismo Responsivo (Santa Catarina)

**Instituição:** SENAC Xanxerê  
**Curso:** Desenvolvimento Web com IA (Turma 2026.25.75)  
**Unidade Curricular:** Front-end de Projetos Web  
**Professor:** Fernando Belini  

---

## Respostas às Questões do Relatório

### 1. Qual a função do componente Carousel no Bootstrap?
O componente **Carousel** tem a função de exibir uma apresentação de slides rotativa (imagens, textos e chamadas para ação) em um mesmo espaço da tela. Ele permite destacar múltiplos conteúdos principais logo na área inicial da página de forma interativa, oferecendo controles de navegação (setas anterior/próximo), indicadores de posição e transição automática ou manual.

### 2. Quais vantagens os Cards oferecem para organização das informações?
Os **Cards** funcionam como contêineres flexíveis e padronizados que agrupam conteúdos relacionados (imagem, título, subtítulo, descrição e botões de ação). As principais vantagens são:
- **Consistência visual:** mantêm alinhamento, espaçamento e proporções uniformes em grades responsivas (`row` e `col`).
- **Escaneabilidade:** facilitam a leitura rápida ao separar cada item (como destinos turísticos) em blocos independentes.
- **Adaptabilidade:** reorganizam-se automaticamente em diferentes tamanhos de tela (1 coluna no celular, 2 no tablet, 3 no desktop) sem quebrar o layout.

### 3. Explique o funcionamento dos componentes Modal.
O **Modal** é uma caixa de diálogo sobreposta à página atual que bloqueia temporariamente a interação com o conteúdo de fundo até ser fechada pelo usuário. No Bootstrap 5, ele funciona por meio da combinação de:
- **Gatilho (Trigger):** um botão ou link com os atributos `data-bs-toggle="modal"` e `data-bs-target="#idDoModal"` (ou acionado via JavaScript).
- **Estrutura HTML:** dividida em `modal-dialog`, `modal-content`, `modal-header`, `modal-body` e `modal-footer`, permitindo exibir detalhes ampliados ou formulários sem precisar carregar uma nova página.

### 4. Qual a importância da responsividade em aplicações web modernas?
A responsividade garante que a interface se adapte de forma fluida a qualquer resolução e dispositivo (smartphones, tablets, notebooks e monitores ultrawide). Hoje, a maioria dos acessos à internet ocorre via dispositivos móveis; portanto, um layout responsivo melhora a experiência do usuário (UX), evita rolagem horizontal indesejada, melhora o ranqueamento nos mecanismos de busca (SEO) e elimina a necessidade de manter versões separadas do site.

### 5. Cite três vantagens do Bootstrap em relação ao CSS desenvolvido totalmente do zero.
1. **Produtividade e agilidade no desenvolvimento:** oferece um sistema de grid de 12 colunas (`container`, `row`, `col-*`) e dezenas de componentes prontos e testados (Navbar, Carousel, Cards, Modals, Tabelas), reduzindo drasticamente o tempo de codificação.
2. **Padronização e responsividade nativa (Mobile-First):** possui breakpoints pré-definidos (`sm`, `md`, `lg`, `xl`, `xxl`) e classes utilitárias consistentes, garantindo comportamento previsível em diferentes navegadores e telas.
3. **Facilidade de manutenção em equipe:** como segue uma convenção amplamente documentada e conhecida no mercado, qualquer desenvolvedor consegue ler, dar manutenção e evoluir o código rapidamente.
