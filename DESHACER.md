# Volver atrás

Los cambios se deshacen del más nuevo al más viejo.

## 1. Fotos y prendas nuevas, video de portada y galería bordó (21/12/2026)

    git revert --no-edit $(git log --format=%h --grep="Fotos y prendas nuevas de BOGA" -1)
    git push

Para quitar solo el bordó de la galería: en `index.html`, borrar la clase `siguenos__grilla--duotono`.

## 2. Volver a poner el Índice y Materiales

Primero hay que deshacer el punto 1, porque esas secciones hablaban de las prendas viejas. Después:

    git revert --no-edit $(git log --format=%h --grep="Juntar Materiales con Colección" -1)
    git push

## Copias completas

- `antes-de-fotos-nuevas`: la página antes del punto 1.
- `antes-de-quitar-secciones`: la página antes de los dos cambios.
