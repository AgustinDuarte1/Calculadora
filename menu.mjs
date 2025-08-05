import readline from 'readline';
import {Calculadora} from './calculadora.mjs'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const calc = new Calculadora();

export function Menu(){

    console.log('\n--- CALCULADORA ---')
    console.log('1. Sumar');
    console.log('2. Restar');
    console.log('3. Multiplicar');
    console.log('4. Dividir');
    console.log('5. Resto');
    console.log('6. Potencia');
    console.log('0. Salir');
    rl.question('Elige una opción: ', manejarOpcion);

}

function pedirNumero(callback){

    rl.question("Ingresa el primer número: ", (input1)=>{
        rl.question("Ingresa el segundo número: ", (input2)=>{
            const a = parseFloat(input1);
            const b = parseFloat(input2);
            if(isNaN(a) || isNaN(b)){
                console.log('Error: Ingresa números válidos')
                Menu();
            } else {
                callback(a, b);
            }
        });
    });
}

function pausarYMostrarMenu() {
    rl.question('Presioná Enter para volver al menú...', () => {
        Menu();
    });
}

function manejarOpcion(opcion) {
    switch (opcion) {
        case '1':
            pedirNumero((a, b) => {
                console.log(`Resultado: ${calc.sumar(a, b)}`);
               pausarYMostrarMenu();
            });
            break;
        case '2':
            pedirNumero((a, b) => {
                console.log(`Resultado: ${calc.restar(a, b)}`);
               pausarYMostrarMenu()
            });
            break;
        case '3':
            pedirNumero((a, b) => {
                console.log(`Resultado: ${calc.multiplicar(a, b)}`);
               pausarYMostrarMenu();
            });
            break;
        case '4':
            pedirNumero((a, b) => {
                console.log(`Resultado: ${calc.dividir(a, b)}`);
               pausarYMostrarMenu()
            });
            break;
        case '5':
            pedirNumero((a, b) => {
                console.log(`Resultado: ${calc.resto(a, b)}`);
                pausarYMostrarMenu()
            });
            break;
        case '6':
            pedirNumero((a, b) => {
                console.log(`Resultado: ${calc.potencia(a, b)}`);
               pausarYMostrarMenu()
            });
            break;
        case '0':
            console.log('Saliendo...');
            rl.close();
            break;
        default:
            console.log('Opción no válida.');
            pausarYMostrarMenu();
    }
}