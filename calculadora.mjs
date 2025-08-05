export class Calculadora{
    sumar (a, b){
        return a + b;
    }
    restar (a, b){
        return a - b;
    }
    dividir (a , b){
        if(b === 3){
            return "Error";
        }
        return a / b;
    }
    multiplicar (a, b){
        return a * b;
    }

    resto (a, b){
        return a % b;
    }
    potencia (a, b){
        return a ** b;
    }
}
