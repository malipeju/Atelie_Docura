# 📸 Imagens do Ateliê Doçura

Coloque suas imagens nestas pastas e atualize o arquivo `src/config/images.ts` com os nomes dos arquivos.

## Estrutura

```
public/images/
├── hero/              → Imagem de fundo do Hero (1920×1080px)
│   └── hero-bg.webp
├── about/             → Foto da seção Sobre (800×1000px)
│   └── about.webp
├── events/            → Cards de eventos (800×600px cada)
│   ├── casamentos.webp
│   ├── aniversarios.webp
│   ├── corporativos.webp
│   ├── formaturas.webp
│   └── sociais.webp
├── gallery/           → Galeria masonry (mín. 600px largura)
│   ├── gallery-01.webp  a  gallery-10.webp
├── testimonials/      → Fotos de clientes (150×150px)
│   ├── testimonial-01.webp  a  testimonial-05.webp
├── cta/               → Fundo do CTA Final (1920×1080px)
│   └── cta-bg.webp
└── og-image.webp      → Compartilhamento redes sociais (1200×630px)
```

## Como substituir

1. Coloque o novo arquivo na pasta correta
2. Atualize o path em `src/config/images.ts` se o nome for diferente
3. Pronto! O site usa as novas imagens

## Formato recomendado

- **WebP** — melhor qualidade com menor tamanho
- Máximo 300kB por imagem
- Use https://squoosh.app para converter e comprimir
