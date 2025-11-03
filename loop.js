//For loop 
let a =2 ;
console.log("table of 2:")
for(let i =0; i<=9; i++){
     let b =i * a;
    // console.log(b);  
} 





//  

const person  ={name:"ABC",
                 age:21 ,
                 city:"pune"
               }

 for(let key in person){
  //  console.log(person[key])
} 


// Pattern question 

let n = 5;
for(let i = 1;  i<=n; i++){ // i=1,2,3,4,5
     let pattern =""         
       for(let j=1;j<=i;j++){   
           pattern = pattern + "* "  //pattern = *
        }
     //console.log(pattern);
} 



//pattern:2 reverse triangle 
let x = 5 ;
for(let i=x ;i>=1;i--){ // i =1,2,3,4,5

                   //for space      //print *
   let pattern = " ".repeat(n-i) +  "* ".repeat(i)
    console.log(pattern);
 }
 

 
 //pattern 3:TRIANGLE 
 
 let y =5 
 for(let i =1;i<=5;i++){
     let pattern = " ".repeat(n-i) + "* ".repeat(i) 
 //   console.log(pattern);
} 



//pattern 3:square  
let e = 5 
for(let i=1;i<=e;i++ ){
    let pattern = ""
    for(let j=1;j<=e;j++){
        if(i=== 1 || i===e || j===1 || j ===e ){
            pattern += "* "
        }else{
            pattern +=" " 
        }
    }

     console.log(pattern);
     
}