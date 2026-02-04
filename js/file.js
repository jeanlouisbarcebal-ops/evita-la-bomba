
tavolo();



let contavolte=0


let quadrati;
console.log(quadrati);
let numRandom=Math.floor(Math.random()*16);
    console.log(numRandom);

    let bloccagioco=document.querySelector("#gioco span");
    console.log(bloccagioco);
    


    quadrati=document.querySelectorAll("#gioco li");
    console.log(quadrati);
    for(let i=0;i<quadrati.length;i++){
        quadrati[i].addEventListener("click",function(){
            console.log("click");
            contavolte++
            // console.log(this,i);
            if(i==numRandom){
                this.classList.add("bomba");
                fine=document.getElementById("fine").style.display="block";
                bloccagioco.classList.add("bloccaGioco");
                document.querySelector("button").addEventListener("click",function()
                {location.reload();
                });
                document.querySelector(".click").innerHTML=contavolte
                
                



                
                
                
                
                
                // finegioco();
                
            }
            else{
                this.classList.add("arcobaleno");
            }
        })
    }    



    // function finegioco(){
    //     fine=document.getElementById("fine").style.display="block";
    //     style.classList.add("bloccaGioco");
        
    
    // }
    
    






function tavolo(){
for(let i=0;i<16;i++){
    document.querySelector("#gioco ul").innerHTML+="<li></li>"
}}
