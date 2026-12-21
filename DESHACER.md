# Volver a poner el Índice y Materiales

El 21/12/2026 se quitó el Índice y se juntó Materiales con La colección, en un solo cambio.
Para volver atrás sin perder la tipografía nueva ni las direcciones:

    git revert --no-edit $(git log --format=%h --grep="Juntar Materiales con Colección" -1)
    git push

La página completa de antes de esta ronda está en la etiqueta `antes-de-quitar-secciones`.
