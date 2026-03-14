function findMultiples(integer, limit) {
  let arr = [] 
  let start = 1
  let product = 1
  while (product <= limit) {
    arr.push(integer * start) 
    start += 1
    product = integer * start 
  }
  return arr 
}
