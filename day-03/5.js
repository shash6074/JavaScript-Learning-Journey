//genrating * patterns

for(let i = 1;i<=3;i++){
    console.log("*".repeat(i))
}

for (let i = 1; i <= 4; i++) {
    let k = "";
    
    for (let j = 1; j <= i; j++) {
        k += j + " ";
    }
    
    console.log(k.trim()); 
}