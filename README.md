# Gestor de tasques

Aplicació Angular per gestionar tasques amb una API local.

## Com executar el projecte

```bash
npm install
npm run api
npm start
```

L'aplicació s'obre a `http://localhost:4200` i l'API funciona al port `4302`.

Per crear el build de producció i veure els chunks:

```bash
npm run build -- --named-chunks
```

## Rutes

 `/tasques`  llista i cerca de tasques 
 `/tasques/:id`  detall d'una tasca 
 `/login`  inici de sessió 
 `/admin`  zona protegida 
 `/estadistiques`  resum de les tasques 

Hi ha més informació de les rutes i les carpetes a [docs/navegacio.md](docs/navegacio.md).

## Login

La ruta `/admin` està protegida amb un guard. Si no hi ha sessió, es redirigeix a login amb `returnUrl`.

Credencials de prova:

```text
Correu: admin@tasques.cat
Pass: angular2026
```

## Rendiment

- `Llista` i `Card` declaren `ChangeDetectionStrategy.OnPush`.
- La llista fa servir Angular CDK i `cdk-virtual-scroll-viewport`.
- El resum d'estadístiques es carrega amb `@defer`.
- La secció d'administració es carrega amb `loadChildren` i es fa preloading amb `PreloadAllModules`.

## Build de producció

Build fet amb `npm run build -- --named-chunks`.

- Mida inicial: `308.64 kB` raw i `86.09 kB` de transfer
- Chunks lazy principals:
  - `tasques-page-component`: `39.95 kB`.
  - `detall-page-component`: `3.40 kB`.
  - `login-page-component`: `2.47 kB`.
  - `estadistiques-page-component`: `1.21 kB`.
  - `estadistiques-cataleg-component`: `1.03 kB` (`@defer`).
  - `admin-routes`: `790 bytes` (`loadChildren`).
