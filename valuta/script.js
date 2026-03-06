
const valuta = document.getElementById("valuta")
const vege = document.createElement("vege")
const btn = document.getElementById("btn")
let huf = document.getElementById("huf")

let valt = 0


btn.addEventListener("click",valtas)




function valtas() {
    
fetch(`https://hexarate.paikama.co/api/rates/HUF/${valuta.value}/latest`)
    .then(res => res.json())
    .then(json => {
        console.log(json.data.mid)
        
        console.log(valuta.value);
        
        
        let p = document.createElement("p")

        console.log(huf);
        

        let huf2 = huf.value * json.data.mid

        p.textContent = huf2

        
        

        console.log(p);
        
        
        document.getElementById("ered").textContent = huf.value + " HUF =  " + huf2.toFixed(2) + " " + valuta.value
                
        
    })    
}










