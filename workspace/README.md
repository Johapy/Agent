# Sucesión de Fibonacci

## ¿Qué es la sucesión de Fibonacci?

La sucesión de Fibonacci es una secuencia infinita de números naturales donde cada término es la suma de los dos anteriores. Comienza con los números 0 y 1, y a partir de ahí cada término siguiente se calcula sumando los dos anteriores.

## Fórmula matemática

La sucesión se define mediante la relación de recurrencia:

```
F₀ = 0
F₁ = 1
Fₙ = Fₙ₋₁ + Fₙ₋₂ para n ≥ 2
```

## Primeros 20 números de Fibonacci

Los primeros 20 números de la sucesión son:
0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584, 4181

## Propiedades interesantes

1. **Relación con la proporción áurea**: A medida que avanzamos en la sucesión, la razón entre un término y su anterior se aproxima a φ (phi), la proporción áurea (≈1.6180339887).

2. **Aparición en la naturaleza**: La sucesión aparece en diversos fenómenos naturales como:
   - La disposición de las hojas en los tallos de las plantas
   - La distribución de las semillas en los girasoles
   - La concha del nautilus
   - La reproducción de los conejos (problema original de Fibonacci)

3. **Aplicaciones en informática**: Se utiliza en algoritmos de optimización, análisis de rendimiento y estructuras de datos.

## Archivo JavaScript

Este repositorio incluye el archivo `sucesion_fibonacci.js` que genera y muestra los primeros 20 números de la sucesión separados por comas.

Para ejecutar el código:
```bash
node sucesion_fibonacci.js
```

## Historia

La sucesión fue descrita por primera vez por el matemático italiano Leonardo de Pisa, también conocido como Fibonacci, en su libro "Liber Abaci" (1202), donde la utilizó para resolver un problema sobre la reproducción de conejos.