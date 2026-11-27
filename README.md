# Cafeteria Afir BH — conceito de vitrine digital

Vitrine mobile-first para descobrir itens do cardápio, conhecer a casa e planejar a visita à Pampulha.

- Prévia publicada: https://oluisvi.github.io/cafeteria-afir-bh-conceito/
- Prancha navegável: https://oluisvi.github.io/cafeteria-afir-bh-conceito/arte/prancha.html
- Imagem da prancha: `arte/prancha-apresentacao.png`

## Interações
- Busca e filtros por grupos do cardápio público.
- Seleção de até seis itens para gerar uma consulta contextual no WhatsApp.
- Rota para o Google Maps e prévia cartográfica OpenStreetMap.
- Navegação responsiva e alternativa de movimento reduzido.

## Fatos e limites
- O cardápio e os valores são uma referência externa consultada em 27/11/2026 e precisam ser validados pela Afir.
- A mensagem criada pelo seletor informa que disponibilidade e valores devem ser confirmados; ela não representa um pedido.
- O endereço, horário e estrutura da casa devem ser confirmados antes de qualquer publicação definitiva.
- As fotos públicas são demonstrativas; obter autorização de uso definitivo.

## Rodar localmente
Sirva esta pasta por HTTP para carregar `menu.json`. Exemplo: `python -m http.server 8000`.

Consulte `BRIEF.md` e `ASSET_CREDITS.md` para fontes, pendências e créditos.
