# Jeff Chan - Personal Portfolio & Application Hub

Welcome to the repository for [superjeffc.com](https://superjeffc.com), the official personal portfolio, project directory, and web application hub for Jeff Chan, Software Engineer.

This codebase powers the central web platform showcasing interactive web applications, engineering articles, and culinary recipes.

---

## Overview & Featured Applications

The platform functions as both a software portfolio and an application portal routing visitors to specialized web applications:

### Creative

#### 1. Photography
* **URL**: [https://photography.superjeffc.com](https://photography.superjeffc.com)
* **Description**: NYC portrait and lifestyle photography showcase featuring iconic location guides and an interactive session booking platform.

#### 2. Recipe Collection & Blog
* **URL**: [https://recipes.superjeffc.com](https://recipes.superjeffc.com) & `/blog/`
* **Description**: A standalone recipes PWA & Instant Pot guide at `recipes.superjeffc.com`, paired with the Unsalted & Unsweetened cooking blog.

### Games & Multiplayer (`/games/`)

#### 3. Cat Crew
* **URL**: [https://catcrew.superjeffc.com](https://catcrew.superjeffc.com)
* **Google Play**: [https://play.google.com/store/apps/details?id=com.superjeffc.catcrew](https://play.google.com/store/apps/details?id=com.superjeffc.catcrew)
* **Description**: A 1-to-16-player couch co-op puzzle platformer powered by Cloudflare Durable Objects where friends stack cats, battle bosses, and play together on a shared screen using smartphone touch controllers.

#### 4. Toy Box
* **URL**: [https://toybox.superjeffc.com](https://toybox.superjeffc.com)
* **Description**: A mobile-first turn-based engine-builder powered by Cloudflare Durable Objects where collectors draft pastel tokens, buy designer matte-vinyl art toys, and claim Showcase Shelves in solo, pass-and-play, or online matches.

#### 5. Too Much Coco
* **URL**: [https://toomuchcoco.superjeffc.com](https://toomuchcoco.superjeffc.com)
* **Description**: A mobile-first push-your-luck fruit salad bag-building board game powered by Cloudflare Durable Objects featuring live bust-probability odds, Daily Specials, solo bot practice, and 4-digit real-time multiplayer lobbies.

#### 6. Hot Pot
* **URL**: [https://hotpot.superjeffc.com](https://hotpot.superjeffc.com)
* **Description**: A cozy, lofi multiplayer virtual hot pot hangout powered by Cloudflare Durable Objects where friends cook ingredients together in real time and chat.

#### 7. Gale Isle
* **URL**: [https://gale.superjeffc.com](https://gale.superjeffc.com)
* **Description**: A multiplayer 3D open-world floating island voxel sandbox built with Three.js and Cloudflare Durable Objects featuring climbing, gliding, building, and elemental abilities.

#### 8. Big Bowl
* **URL**: [https://bigbowl.superjeffc.com](https://bigbowl.superjeffc.com)
* **Description**: A digital multiplayer word party game tailored for group events, parties, and social gatherings.

#### 9. Word Frog
* **URL**: [https://wordfrog.superjeffc.com](https://wordfrog.superjeffc.com)
* **Description**: An interactive browser-based word-guessing game designed to test and challenge user vocabulary with engaging gameplay mechanics.

#### 10. Yut (Yut Nori)
* **URL**: [https://yut.superjeffc.com](https://yut.superjeffc.com)
* **Google Play**: [https://play.google.com/store/apps/details?id=com.superjeffc.yut](https://play.google.com/store/apps/details?id=com.superjeffc.yut)
* **Description**: A modern digital adaptation of the traditional Korean board game Yut Nori, available on the web and Google Play.

### Tools
* **FinLab** ([https://finance.superjeffc.com](https://finance.superjeffc.com)) *(Built by me)*: A 100% client-side, local-first personal finance and retirement modeling workbench featuring progressive tax math, Monte Carlo simulations, scenario comparisons, and auditable year-by-year ledgers.
* **PDF Tools** ([https://pdf.superjeffc.com](https://pdf.superjeffc.com)) *(Self-hosted · BentoPDF)*: Self-hosted [BentoPDF](https://www.bentopdf.com/) instance to merge, split, compress, and convert PDFs locally in the browser.
* **Draw** ([https://draw.superjeffc.com](https://draw.superjeffc.com)) *(Self-hosted · Excalidraw)*: Self-hosted [Excalidraw](https://excalidraw.com/) whiteboard and diagramming canvas with local multi-board storage.

---

## Technical Stack & Architecture

* **Core Engine**: Jekyll (Ruby-based static site generator using Liquid templating)
* **Frontend Framework & Styling**: Tailwind CSS v4 with custom responsive design layouts
* **SEO & Metadata**: JSON-LD Structured Schema markup for search engine discovery, custom Open Graph metadata, WebP image asset pipeline
* **Deployment & Hosting**: Cloudflare Workers with Static Assets (`superjeffc-site`) and Workers Builds auto-deploy, with HTTP security headers (`_headers`) and redirects (`_redirects`)

---

## Repository Structure

```
.
├── _config.yml               # Jekyll configuration and collection definitions
├── _data/                    # Structured YAML data (games catalog)
├── _headers                  # Security and caching headers configuration
├── _includes/                # Reusable HTML snippets (schema, theme)
├── _layouts/                 # Jekyll page templates (default, blog, post)
├── _posts/                   # Technical and general blog posts
├── assets/                   # Static assets (images, compiled CSS, icons)
├── blog/                     # Blog landing section
├── contact.html              # Contact information page
├── games/                    # Dedicated Games & Multiplayer landing page
├── index.html                # Main landing page featuring project showcase
├── package.json              # Node.js dependencies (Tailwind CSS v4)
├── src/                      # Source CSS files (Tailwind directives)
└── wrangler.jsonc            # Cloudflare Workers Static Assets configuration
```

---

## Local Development & Setup

### Prerequisites
* **Ruby** (v3.0 or higher recommended)
* **Bundler** (`gem install bundler`)
* **Node.js** (v18 or higher recommended)

### Installation & Execution Steps

1. **Clone the Repository**
   ```bash
   git clone https://github.com/superjeffc/superjeffc.github.io.git
   cd superjeffc.github.io
   ```

2. **Install Ruby Dependencies**
   ```bash
   bundle install
   ```

3. **Install Node Dependencies**
   ```bash
   npm install
   ```

4. **Run the Local Development Server**
   ```bash
   bundle exec jekyll serve --livereload
   ```

   Once started, access the local site at `http://localhost:4000`.

---

## License & Rights

Copyright (c) 2026 Jeff Chan. All rights reserved.

No part of this repository or its associated project materials may be reproduced, distributed, or transmitted in any form or by any means without the prior written permission of the owner.
