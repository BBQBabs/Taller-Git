const SecretNumber = Math.floor (Math.random()* 5) +1;

let attempts;

while(true) {

attempts = prompt("ingresa un numero del 1 al 5 para empezar el juego cole"); 
if(attempts == SecretNumber)
    { 
        console.log("Eche pero que pelado tan pilo");
        break;
    }
    else if(attempts < SecretNumber) 
    { 
        console.log("Nombe papi tas lejos")
    }
    else if (attempts> SecretNumber)
    { 
        console.log("Ñerda te falta un pelo e' burra")
    }
    
}