# Atlas Logistics Group

Proyecto final de Desarrollo Web realizado como sitio institucional estático para un grupo empresarial logístico ficticio: **Atlas Logistics Group**.

El sitio presenta una estructura corporativa orientada a servicios logísticos integrales, empresas del grupo, información institucional y contacto.

## Descripción del proyecto

Atlas Logistics Group es una propuesta académica basada en un ecosistema logístico compuesto por distintas unidades especializadas:

- ALG — Atlas Logistics Group
- ATL — Atlas Transport Logistics
- ACB — Atlas Customs Brokers
- AIB — Atlas Insurance Brokers
- AGA — Atlas Global Alliance

El objetivo del sitio es comunicar de forma clara los servicios, la estructura empresarial y la propuesta de valor del grupo, manteniendo una navegación simple, responsive y funcional.

## Páginas del sitio

El proyecto cuenta con cinco páginas principales:

- Inicio
- Quiénes Somos
- Empresas
- Servicios
- Contacto

## Tecnologías utilizadas

- HTML5
- CSS3
- SASS / SCSS
- Bootstrap 5.3
- Bootstrap Icons
- JavaScript
- Google Fonts

## Características principales

- Sitio web responsive.
- Navegación principal con menú hamburguesa en mobile.
- Estructura semántica en HTML.
- Estilos organizados con SASS.
- Uso de Bootstrap para grillas, navbar, botones y componentes responsive.
- Botón flotante de WhatsApp.
- Páginas internas conectadas entre sí.
- Formulario de contacto visual.
- Uso de imágenes optimizadas en formato WebP/PNG.

## Estructura de carpetas

```text
PROYECTO-FINAL-ATLAS/
├── assets/
│   └── img/
│       ├── empresas/
│       ├── global/
│       ├── home/
│       ├── quienes-somos/
│       └── servicios/
├── css/
│   ├── styles.css
│   └── styles.css.map
├── js/
│   └── main.js
├── pages/
│   ├── contacto.html
│   ├── empresas.html
│   ├── quienes-somos.html
│   └── servicios.html
├── scss/
│   ├── _base.scss
│   ├── _buttons.scss
│   ├── _cards.scss
│   ├── _extend.scss
│   ├── _footer.scss
│   ├── _forms.scss
│   ├── _header.scss
│   ├── _mixins.scss
│   ├── _responsive.scss
│   ├── _sections.scss
│   ├── _variables.scss
│   └── styles.scss
├── index.html
└── README.md
```

## Compilación de SASS

El archivo principal de SASS es:

```text
scss/styles.scss
```

El CSS compilado se genera en:

```text
css/styles.css
```

Comando utilizado para compilar:

```bash
npx.cmd sass scss/styles.scss css/styles.css
```

## Autor

Proyecto desarrollado por Andrés Felipe Villarreal como entrega académica de Desarrollo Web.

## Estado del proyecto

Proyecto finalizado para entrega académica.