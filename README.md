**Iris Classifier - Disciplina de Ciência de Dados**

Uma pequena aplicação front-end que demonstra um classificador simples para flores Iris usando regras de decisão. Este projeto é pensado para estudo e apresentação — interface bonita, interativa e leve.

**Demonstração**:

- Abra `Iris.html` no navegador (duplo clique) ou rode um servidor local (Live Server).

**Funcionalidades**:

- Interface responsiva com visual moderno.
- Animações sutis (glow e pétalas).
- Classificação simples baseada em regras (comprimento e largura da pétala).
- Pontuação que aumenta conforme o usuário realiza classificações.

**Arquitetura do Projeto**:

- `Iris.html` : Página principal (HTML minimalista, referencia assets).
- `assets/css/style.css` : Estilos do projeto (extraídos do HTML).
- `assets/js/app.js` : Lógica JavaScript (manipula perguntas e classificação).
- `assets/icons/iris.svg` : Ícone da aplicação (favicon).
- `assets/images/` : Pasta para imagens adicionais (vazia por padrão).

**Como usar (local)**:

1. Abrir `Iris.html` diretamente no navegador (Windows: duplo clique).
2. Ou rodar um servidor local (recomendado para desenvolvimento):

```bash
# usando Python 3
python -m http.server 8000
# então abra http://localhost:8000/Iris.html
```

**Como está implementado o classificador**:

- O algoritmo é uma árvore de decisão simples com regras hard-coded em `assets/js/app.js`.
- Destina-se apenas a demonstração didática, não para produção.

**Sugestões de melhorias**:

- Substituir regras hard-coded por modelo treinado (ex.: TensorFlow.js).
- Adicionar testes unitários e validação de entradas.
- Melhorar acessibilidade (labels ARIA, foco no teclado).
- Gerar favicons em formatos `.ico` e `.png` para compatibilidade máxima.

**Contribuindo**:

- Crie uma branch com sua feature: `git checkout -b feat/minha-melhora`.
- Abra um pull request descrevendo as mudanças.

**Licença**:

- Livre para estudo e uso educacional. Cite o autor ao reutilizar.

**Contato**:

- Informe se quiser que eu gere favicons raster, um `README` em inglês, ou um deploy simples.
