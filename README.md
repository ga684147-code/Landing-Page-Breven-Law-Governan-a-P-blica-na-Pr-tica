# Governança Pública na Prática · BrevenLaw

Landing page do curso de capacitação sobre a ABNT NBR 17265:2026. Projeto Next.js com React, TypeScript, Tailwind CSS e Motion.

```bash
npm ci
npm run dev
```

Para rodar como produção, use `npm run build` e `npm run start`.

Configure `COURSE_CHECKOUT_URL` com a URL HTTPS oficial de inscrição antes do build. Os CTAs introdutórios levam à seção de inscrição. O botão final direciona ao checkout quando configurado e exibe o estado indisponível quando a URL está vazia ou inválida.

Os seis módulos e a lista de entregáveis ficam em `app/content.ts`. A marca tem como referência o Figma BrevenLaw. O arquivo local do logotipo é o original publicado pela marca em `brevenlaw.com/wp-content/uploads/2022/02/Grupo-1-1.png`. As ilustrações animadas da landing page são implementadas em CSS e React.
