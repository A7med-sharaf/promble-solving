
// 1-check if Empty value retutn 0
// 2-fine the heighest number
// 3-fine the lowest number
// 4-filter the array 
// 5-sum all number in array

function sumhighestandlowestnumber(arr){

    // let minvalue= Math.min(...arr)
    // let maxvalue= Math.max(...arr)

    // let filterArray= arr.filter((y)=> y !== minvalue && y !== maxvalue)
    // let reducevalue=filterArray.reduce((acc,current)=> acc+current,0 )
    // console.log(reducevalue)

    // return arr.filter((x)=> x !== Math.min(...arr) && x !== Math.max(...arr)).reduce((acc,currnt)=> acc + currnt ,0)

    return arr.sort().slice(1,-1).reduce((acc,currnt)=> acc + currnt,0)

    

}


console.log(sumhighestandlowestnumber([1,4,2,3,6,5]))
