/**
 * Problema 2: Ordenar lista de diccionarios por key usando funciones lambda
 * Programa interactivo donde el usuario ingresa los datos
 */

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Función que ordena una lista de objetos por una clave específica usando lambda
const sortByKey = (list, key) => {
    return [...list].sort((a, b) => {
        const valueA = a[key];
        const valueB = b[key];
        
        // Si son números, usar comparación numérica
        if (typeof valueA === 'number' && typeof valueB === 'number') {
            return valueA - valueB;
        }
        
        // Si son strings o mixtos, usar comparación lexicográfica
        return String(valueA).localeCompare(String(valueB));
    });
};

// Función para mostrar el menú principal
const showMenu = () => {
    console.clear();
    console.log("=".repeat(60));
    console.log("PROBLEMA 2: ORDENAMIENTO DE DICCIONARIOS CON FUNCIONES LAMBDA");
    console.log("=".repeat(60));
    console.log("1. Usar datos de ejemplo");
    console.log("2. Ingresar datos personalizados");
    console.log("3. Salir");
    console.log("-".repeat(60));
};

// Función para procesar el ordenamiento
const processSort = (list, callback) => {
    if (list.length === 0) {
        console.log("ERROR: La lista esta vacia!");
        callback();
        return;
    }
    
    console.log("\nLista original:");
    list.forEach((obj, index) => {
        console.log(`${index + 1}. ${JSON.stringify(obj)}`);
    });
    
    // Obtener las claves disponibles
    const keys = Object.keys(list[0]);
    console.log("\nClaves disponibles:", keys.join(', '));
    
    rl.question('\nPor que clave deseas ordenar? ', (key) => {
        if (!keys.includes(key)) {
            console.log(`ERROR: La clave '${key}' no existe. Claves validas: ${keys.join(', ')}`);
            setTimeout(() => processSort(list, callback), 2000);
            return;
        }
        
        const sortedList = sortByKey(list, key);
        
        console.log(`\nLista ordenada por '${key}':`);
        sortedList.forEach((obj, index) => {
            console.log(`${index + 1}. ${JSON.stringify(obj)}`);
        });
        
        console.log("\nDeseas ordenar por otra clave? (s/n)");
        rl.question('', (answer) => {
            if (answer.toLowerCase() === 's') {
                processSort(list, callback);
            } else {
                callback();
            }
        });
    });
};

// Datos de ejemplo
const exampleData = [
    {'make': 'Nokia', 'model': 216, 'color': 'Black'},
    {'make': 'Mi Max', 'model': 2, 'color': 'Gold'},
    {'make': 'Samsung', 'model': 7, 'color': 'Blue'}
];

// Función para ingresar datos personalizados
const enterCustomData = (callback) => {
    console.log("\nINGRESO DE DATOS PERSONALIZADOS");
    console.log("Formato: clave1:valor1,clave2:valor2,clave3:valor3");
    console.log("Ejemplo: make:Toyota,model:2020,color:Red");
    console.log("Para numeros, no usar comillas. Para terminar, escribir 'fin'");
    
    const customList = [];
    
    const addObject = () => {
        rl.question(`\nObjeto ${customList.length + 1} (o 'fin' para terminar): `, (input) => {
            if (input.toLowerCase() === 'fin') {
                if (customList.length === 0) {
                    console.log("ERROR: Debes ingresar al menos un objeto!");
                    setTimeout(() => addObject(), 1000);
                    return;
                }
                callback(customList);
                return;
            }
            
            try {
                const obj = {};
                const pairs = input.split(',');
                
                pairs.forEach(pair => {
                    const [key, value] = pair.split(':').map(s => s.trim());
                    // Intentar convertir a número si es posible
                    const numValue = Number(value);
                    obj[key] = isNaN(numValue) ? value : numValue;
                });
                
                customList.push(obj);
                console.log(`Agregado: ${JSON.stringify(obj)}`);
                addObject();
                
            } catch (error) {
                console.log("ERROR: Formato incorrecto. Intenta de nuevo.");
                setTimeout(() => addObject(), 1000);
            }
        });
    };
    
    addObject();
};

// Función principal
const main = () => {
    showMenu();
    
    rl.question('Selecciona una opcion (1-3): ', (option) => {
        switch (option) {
            case '1':
                console.log("\nUsando datos de ejemplo:");
                processSort(exampleData, main);
                break;
                
            case '2':
                enterCustomData((customList) => {
                    processSort(customList, main);
                });
                break;
                
            case '3':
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