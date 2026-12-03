# Regras para agentes e colaboradores

## Idioma

- **Todo o conteúdo do site está em português de Portugal (pt-PT).** Isto inclui textos visíveis, textos alternativos das imagens (`alt`), `aria-label`, títulos e metadados.
- **Toda a documentação está em português de Portugal:** README, este ficheiro, comentários no código e nos workflows, e descrições de pull requests.
- Usar a norma do Acordo Ortográfico de 1990 (p. ex. "atividade", "ótimo", "receção").

## Conteúdo

- Não mencionar o antigo espaço de eventos (a quinta onde a empresa funcionou anteriormente) em textos, nomes de ficheiros ou imagens. Excluir ou desfocar fotografias onde o nome ou a fachada desse espaço sejam visíveis.
- A atividade está em pausa: não prometer serviços, preços nem disponibilidade.
- Não publicar nomes de clientes visíveis em convites, marcadores ou placas; desfocar ou cortar.

## Estilo

- O nome "Narcisu's" usa a fonte manuscrita Allura (variável CSS `--script`), a imitar o logótipo.
- Novas fotografias entram em `src/assets/galeria/<tema>/` e são registadas em `src/data/galeria.json`.
- Todas as fotografias da galeria levam a marca de água "Narcisu's". Aplicar a cada fotografia nova, uma única vez: `python3 scripts/marca-dagua.py <ficheiro>`.
