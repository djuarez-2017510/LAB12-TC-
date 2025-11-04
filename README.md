# LAB12-TC - Programación Funcional con JavaScript

Este laboratorio contiene la implementación de 3 ejercicios de programación funcional utilizando JavaScript y funciones lambda (arrow functions).


[![Miniatura del Video](https://img.youtube.com/vi/MfySfcyWVWE/hqdefault.jpg)](https://youtu.be/MfySfcyWVWE)

## Ejercicios Implementados

### Problema 2: Ordenamiento de Lista de Diccionarios (25%)
**Archivo:** `problema2.js`

Programa que ordena una lista de diccionarios con respecto a una clave indicada, usando funciones lambda.

**Ejemplo de uso:**
```
Lista original:
1. {"make":"Nokia","model":216,"color":"Black"}
2. {"make":"Mi Max","model":2,"color":"Gold"}
3. {"make":"Samsung","model":7,"color":"Blue"}

Lista ordenada por 'model':
1. {"make":"Mi Max","model":2,"color":"Gold"}
2. {"make":"Samsung","model":7,"color":"Blue"}
3. {"make":"Nokia","model":216,"color":"Black"}
```

**Técnicas utilizadas:**
- `Array.sort()` con arrow functions
- Comparación numérica y lexicográfica
- Funciones genéricas para diferentes tipos de datos

**Modo interactivo:**
- Menú de selección con datos de ejemplo o personalizados
- Ingreso de objetos con formato `clave:valor,clave2:valor2`
- Selección dinámica de la clave de ordenamiento
- Validación de claves existentes

### Problema 3: Matriz Transpuesta (25%)
**Archivo:** `problema3.js`

Programa que calcula la matriz transpuesta X^T de una matriz X (lista de listas), usando funciones lambda.

**Ejemplo de uso:**
```
Matriz Original (X):
[1  2  3]
[4  5  6]
[7  8  9]

Matriz Transpuesta (X^T):
[1  4  7]
[2  5  8]
[3  6  9]
```

**Técnicas utilizadas:**
- `Array.map()` con arrow functions
- `Array.from()` para crear nuevos arrays
- `Array.reduce()` como alternativa funcional

**Modo interactivo:**
- Matrices de ejemplo (3x3 y rectangular)
- Ingreso de matrices personalizadas fila por fila
- Validación de dimensiones consistentes
- Visualización matemática de matrices

### Problema 4: Eliminación de Elementos (25%)
**Archivo:** `problema4.js`

Programa que elimina elementos indicados de una lista, usando funciones lambda.

**Ejemplo de uso:**
```
Lista original:
["rojo","verde","azul","amarillo","gris","blanco","negro"]

Elementos a eliminar:
["amarillo","cafe","blanco"]

Lista resultante:
["rojo","verde","azul","gris","negro"]
```

**Técnicas utilizadas:**
- `Array.filter()` con arrow functions
- `Set` para optimización en listas grandes
- `Array.reduce()` como método alternativo

**Modo interactivo:**
- Ejemplos predefinidos (colores y números)
- Ingreso de listas personalizadas separadas por comas
- Formato de salida simplificado tipo array
- Estadísticas de eliminación y elementos restantes

## Cómo Ejecutar

### Ejecutar ejercicios individuales:
```bash
node problema2.js  # Ordenamiento interactivo de diccionarios
node problema3.js  # Matriz transpuesta interactiva  
node problema4.js  # Eliminación interactiva de elementos
```

### Características Interactivas:
- **Problema 2**: Permite ingresar diccionarios personalizados y seleccionar la clave de ordenamiento
- **Problema 3**: Permite ingresar matrices personalizadas de cualquier tamaño
- **Problema 4**: Permite ingresar listas personalizadas y elementos a eliminar
- **Validación**: Todos los programas incluyen validación de entrada y manejo de errores
- **Ejemplos**: Cada programa incluye datos de ejemplo para pruebas rápidas

## Características del Código

### Programación Funcional
- Uso extensivo de arrow functions (funciones lambda)
- Funciones puras sin efectos secundarios
- Inmutabilidad de datos (uso de spread operator `...`)
- Composición de funciones

### Métodos Funcionales de JavaScript
- `Array.map()`: Transformación de elementos
- `Array.filter()`: Filtrado de elementos
- `Array.sort()`: Ordenamiento con comparadores
- `Array.reduce()`: Reducción a un valor único
- `Array.from()`: Creación de nuevos arrays

### Múltiples Implementaciones
Cada ejercicio incluye diferentes enfoques funcionales para mostrar la versatilidad del paradigma:
- Versiones básicas y optimizadas
- Métodos alternativos usando diferentes funciones de orden superior
- Ejemplos adicionales con casos edge

## Estructura del Proyecto

```
LAB12-TC-/
├── .gitignore      # Archivos ignorados por Git
├── problema2.js    # Ordenamiento de diccionarios
├── problema3.js    # Matriz transpuesta
├── problema4.js    # Eliminación de elementos
└── README.md       # Este archivo
```

## Conceptos Aplicados

1. **Funciones Lambda (Arrow Functions)**: Sintaxis concisa para funciones
2. **Funciones de Orden Superior**: Funciones que toman otras funciones como parámetros
3. **Inmutabilidad**: No modificar datos originales
4. **Composición Funcional**: Combinar funciones simples para crear comportamientos complejos
5. **Programación Declarativa**: Describir qué hacer en lugar de cómo hacerlo

## Control de Versiones

El proyecto incluye un `.gitignore` configurado para:
- Ignorar `node_modules/` (si se instalan dependencias en el futuro)
- Excluir archivos temporales del sistema (.DS_Store, Thumbs.db)
- Ignorar configuraciones del editor (.vscode/, .idea/)
- Excluir archivos de log y caché
