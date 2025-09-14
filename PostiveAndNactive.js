// function 
// Default number 0
// for loop 
// if condition

function getNumberOfpostive(x){
    
    
    return x.filter((n)=> n>0).reduce((acc,current)=> acc+ current ,0)


}

console.log(getNumberOfpostive([-1,2,3,4,5,-6]))