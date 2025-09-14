

function sumhighandlowers(arr){
    if(arr==null){
        return 0
    } 
        
    let minvalue=Math.min(...arr)
    let maxvalue=Math.max(...arr)

    let fliterarry= arr.filter((x)=> x !== minvalue && x !== maxvalue).reduce((acc,currnt)=> acc+ currnt,0)

    
    console.log(fliterarry)

}
sumhighandlowers([1,2,3,4,8,10])