const SecretNumber = Math.floor (Math.random()* 20) +1;

let attempts;

while(true) {

attempts = prompt("ingresa un numero del 1 al 20 plox"); 
if(attempts == SecretNumber)
    { 
        console.log("Acertaste, el numero es correcto");
        break;
    }
    else if(attempts < SecretNumber) 
    { 
        console.log("Sigue intentando")
    }
    else if (attempts> SecretNumber)
    { 
        console.log("Ya casi le atinas ")
    }
    
}