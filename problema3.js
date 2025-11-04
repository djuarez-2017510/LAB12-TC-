/**
 * Problema 3: Calcular matriz transpuesta usando funciones lambda
 * Programa interactivo donde el usuario ingresa la matriz
 */

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Función que calcula la transpuesta de una matriz usando map y funciones lambda
const transpose = (matrix) => {
    if (matrix.length === 0 || matrix[0].length === 0) {
        return [];
    }
    
    const numColumns = matrix[0].length;
    return Array.from({length: numColumns}, (_, colIndex) =>
        matrix.map(row => row[colIndex])
    );
};

// Función para mostrar matriz en formato matemático
const printMatrix = (matrix, name) => {
    console.log(`\n${name}:`);
    if (matrix.length === 0) {
        console.log("Matriz vacía");
        return;
    }
    
    matrix.forEach(row => {
        console.log(`[${row.map(val => String(val).padStart(3)).join(' ')}]`);
    });
};

// Función para mostrar el menú
const showMenu = () => {
    console.clear();
    console.log("=".repeat(60));
    console.log("PROBLEMA 3: MATRIZ TRANSPUESTA CON FUNCIONES LAMBDA");
    console.log("=".repeat(60));
    console.log("1. Usar matriz de ejemplo 3x3");
    console.log("2. Usar matriz rectangular de ejemplo");
    console.log("3. Ingresar matriz personalizada");
    console.log("4. Salir");
    console.log("-".repeat(60));
};

// Función para procesar la transposición
const processTranspose = (matrix, callback) => {
    console.log("\nPROCESANDO MATRIZ:");
    
    // Validar matriz
    if (matrix.length === 0) {
        console.log("ERROR: La matriz esta vacia!");
        callback();
        return;
    }
    
    // Verificar que todas las filas tengan la misma longitud
    const firstRowLength = matrix[0].length;
    const isValidMatrix = matrix.every(row => row.length === firstRowLength);
    
    if (!isValidMatrix) {
        console.log("ERROR: Todas las filas deben tener la misma cantidad de elementos!");
        callback();
        return;
    }
    
    printMatrix(matrix, "Matriz Original (X)");
    
    console.log(`\nDimensiones: ${matrix.length} filas x ${matrix[0].length} columnas`);
    
    // Calcular transpuesta usando función lambda
    const transposed = transpose(matrix);
    
    printMatrix(transposed, "Matriz Transpuesta (X^T)");
    
    console.log(`\nNuevas dimensiones: ${transposed.length} filas x ${transposed[0].length} columnas`);
    
    console.log("\nTransposicion completada exitosamente!");
    
    rl.question('\nDeseas procesar otra matriz? (s/n): ', (answer) => {
        if (answer.toLowerCase() === 's') {
            callback();
        } else {
            main();
        }
    });
};

// Matrices de ejemplo
const example3x3 = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

const exampleRectangular = [
    [1, 2, 3, 4],
    [5, 6, 7, 8]
];

// Función para ingresar matriz personalizada
const enterCustomMatrix = (callback) => {
    console.log("\nINGRESO DE MATRIZ PERSONALIZADA");
    console.log("Ingresa cada fila separando los numeros con espacios");
    console.log("Ejemplo: 1 2 3");
    console.log("Escribe 'fin' cuando termines de ingresar todas las filas");
    
    const matrix = [];
    
    const addRow = (rowNumber) => {
        rl.question(`Fila ${rowNumber}: `, (input) => {
            if (input.toLowerCase() === 'fin') {
                if (matrix.length === 0) {
                    console.log("ERROR: Debes ingresar al menos una fila!");
                    setTimeout(() => addRow(rowNumber), 1000);
                    return;
                }
                callback(matrix);
                return;
            }
            
            try {
                const row = input.trim().split(/\s+/).map(num => {
                    const parsed = parseFloat(num);
                    if (isNaN(parsed)) {
                        throw new Error(`"${num}" no es un número válido`);
                    }
                    return parsed;
                });
                
                if (row.length === 0) {
                    console.log(" Debes ingresar al menos un número!");
                    setTimeout(() => addRow(rowNumber), 1000);
                    return;
                }
                
                // Verificar que todas las filas tengan la misma longitud
                if (matrix.length > 0 && row.length !== matrix[0].length) {
                    console.log(`ERROR: Esta fila tiene ${row.length} elementos, pero las anteriores tienen ${matrix[0].length}!`);
                    setTimeout(() => addRow(rowNumber), 1000);
                    return;
                }
                
                matrix.push(row);
                console.log(`Fila ${rowNumber} agregada: [${row.join(' ')}]`);
                addRow(rowNumber + 1);
                
            } catch (error) {
                console.log(`ERROR: ${error.message}`);
                setTimeout(() => addRow(rowNumber), 1000);
            }
        });
    };
    
    addRow(1);
};

// Función principal
const main = () => {
    showMenu();
    
    rl.question('Selecciona una opcion (1-4): ', (option) => {
        switch (option) {
            case '1':
                console.log("\nUsando matriz 3x3 de ejemplo:");
                processTranspose(example3x3, main);
                break;
                
            case '2':
                console.log("\nUsando matriz rectangular de ejemplo:");
                processTranspose(exampleRectangular, main);
                break;
                
            case '3':
                enterCustomMatrix((matrix) => {
                    processTranspose(matrix, main);
                });
                break;
                
            case '4':
                console.log("\nHasta luego!");
                rl.close();
                break;
                
            default:
                console.log("ERROR: Opcion no valida. Intenta de nuevo.");
                setTimeout(main, 1000);
        }
    });
};

// Iniciar el programa
main();