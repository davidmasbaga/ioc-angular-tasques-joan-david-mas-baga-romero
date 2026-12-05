# Navegació

## Rutes

 `/`  redirecció a tasques  -  ruta inicial 
 
 `/tasques`  llista de tasques  `loadComponent`  pot tenir `terme` i `categoria` a la URL 

 `/tasques/:id`  detall d'una tasca  `loadComponent`  pestanya amb `tab` 

 `/login`  formulari de login  `loadComponent`  rep `returnUrl` 

 `/admin`  administració  `loadChildren`  necessita estar loguejat 

 `/estadistiques`  estadístiques  `loadComponent`  de moment és una pàgina bàsica 

 `**`  redirecció a tasques  -  si la ruta no existeix 

## Carpetes

```text
src/app/
    components/     components que es reutilitzen
    pages/          pantalles de l'aplicació
    features/admin/ rutes de la part d'admin
    services/       tasques, historial i login
    models/         tipus de les tasques
    guards/         auth.guard
    app.routes.ts   rutes principals
    app.config.ts   Router i preloading
```

## Decisions

- Les pàgines van a `pages` i els components petits a `components`.
- Admin està separat perquè es carrega amb `loadChildren`.
- A `app.config.ts` faig servir `withPreloading(PreloadAllModules)`. Així admin és lazy però Angular el pot descarregar en segon pla després d'arrencar.
- El guard de `/admin` és `authGuard`.

## Login

La ruta protegida és `/admin`.

Credencials de prova:

```text
admin@tasques.cat
angular2026
```

Si no hi ha sessió, el guard envia a login amb `returnUrl`. Quan el login és correcte, es torna a la ruta que hi havia guardada.

## Detall i cerca

- El detall llegeix l'id de la URL.
- Les pestanyes són `?tab=detall`, `?tab=informacio` i `?tab=planificacio`.
- La cerca guarda `terme` i `categoria` a la URL.
