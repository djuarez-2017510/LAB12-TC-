/**
 * Problema 4: Eliminar elementos indicados de una lista usando funciones lambda
 * Programa interactivo donde el usuario ingresa la lista y elementos a eliminar
 */

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Función que elimina elementos usando filter y funciones lambda
const removeElements = (originalList, elementsToRemove) => {
    return originalList.filter(element => !elementsToRemove.includes(element));
};

// Versión optimizada para listas grandes usando Set
const removeElementsOptimized = (originalList, elementsToRemove) => {
    const removeSet = new Set(elementsToRemove);
    return originalList.filter(element => !removeSet.has(element));
};

// Función para mostrar el menú
const showMenu = () => {
    console.clear();
    console.log("=".repeat(60));
    console.log("PROBLEMA 4: ELIMINACIÓN DE ELEMENTOS CON FUNCIONES LAMBDA");
    console.log("=".repeat(60));
    console.log("1. Usar datos de ejemplo (colores)");
    console.log("2. Usar ejemplo con números");
    console.log("3. Ingresar datos personalizados");
    console.log("4. Salir");
    console.log("-".repeat(60));
};

// Función para procesar la eliminación con análisis paso a paso
const processRemoval = (originalList, elementsToRemove, callback) => {
    console.log("\nANALISIS DE ELIMINACION:");
    console.log("-".repeat(40));
    
    console.log("\nLista original:");
    console.log(JSON.stringify(originalList));
    
    console.log("\nElementos a eliminar:");
    console.log(JSON.stringify(elementsToRemove));
    
    // Aplicar la función lambda de eliminación
    const result = removeElements(originalList, elementsToRemove);
    
    console.log("\nLista resultante:");
    console.log(JSON.stringify(result));
    
    console.log(`\nEstadisticas:`);
    console.log(`  - Elementos originales: ${originalList.length}`);
    console.log(`  - Elementos eliminados: ${originalList.length - result.length}`);
    console.log(`  - Elementos restantes: ${result.length}`);
    
    rl.question('\n¿Deseas probar otra eliminación? (s/n): ', (answer) => {
        if (answer.toLowerCase() === 's') {
            callback();
        } else {
            main();
        }
    });
};

// Datos de ejemplo
const colorsExample = {
    list: ['rojo', 'verde', 'azul', 'amarillo', 'gris', 'blanco', 'negro'],
    toRemove: ['amarillo', 'cafe', 'blanco']
};

const numbersExample = {
    list: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    toRemove: [2, 4, 6, 8, 11]
};

// Función para ingresar datos personalizados
const enterCustomData = (callback) => {
    console.log("\nINGRESO DE DATOS PERSONALIZADOS");
    console.log("Separa los elementos con comas (,)");
    console.log("Ejemplo: elemento1, elemento2, elemento3");
    
    rl.question('\nIngresa la lista original: ', (listInput) => {
        try {
            const originalList = listInput.split(',').map(item => {
                const trimmed = item.trim();
                // Intentar convertir a número si es posible
                const numValue = Number(trimmed);
                return isNaN(numValue) ? trimmed : numValue;
            }).filter(item => item !== ''); // Filtrar elementos vacíos
            
            if (originalList.length === 0) {
                console.log("ERROR: Debes ingresar al menos un elemento!");
                setTimeout(() => enterCustomData(callback), 1000);
                return;
            }
            
            console.log(`\nLista ingresada (${originalList.length} elementos):`, originalList);
            
            rl.question('\nIngresa los elementos a eliminar: ', (removeInput) => {
                try {
                    const elementsToRemove = removeInput.split(',').map(item => {
                        const trimmed = item.trim();
                        const numValue = Number(trimmed);
                        return isNaN(numValue) ? trimmed : numValue;
                    }).filter(item => item !== '');
                    
                    console.log(`\nElementos a eliminar (${elementsToRemove.length} elementos):`, elementsToRemove);
                    
                    callback(originalList, elementsToRemove);
                    
                } catch (error) {
                    console.log("ERROR: Error procesando elementos a eliminar. Intenta de nuevo.");
                    setTimeout(() => enterCustomData(callback), 1000);
                }
            });
            
        } catch (error) {
            console.log("ERROR: Error procesando la lista. Intenta de nuevo.");
            setTimeout(() => enterCustomData(callback), 1000);
        }
    });
};

// Función principal
const main = () => {
    showMenu();
    
    rl.question('Selecciona una opción (1-4): ', (option) => {
        switch (option) {
            case '1':
                console.log("\nUsando ejemplo de colores:");
                processRemoval(colorsExample.list, colorsExample.toRemove, main);
                break;
                
            case '2':
                console.log("\nUsando ejemplo de numeros:");
                processRemoval(numbersExample.list, numbersExample.toRemove, main);
                break;
                
            case '3':
                enterCustomData((originalList, elementsToRemove) => {
                    processRemoval(originalList, elementsToRemove, main);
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