//1:
// function isEvenOdd(number){
//     if (number % 2 == 0) return "Even"
//     else return "Odd"
// }

// console.log(isEvenOdd(3))

// 2:
// function isEligibleForVote(age){
//     const MIN_AGE = 18;

//     if(age > MIN_AGE){
//         console.log("eligible to vote !");
//     } else{
//         console.log("Only citizens above 18 years are eligible to vote !")
//     }
// };

// isEligibleForVote(20)

//3:
//  const MIN_PURCHASE_AMOUNT =  500

//  function isEligibleForDiscount(isMember,amount){
//     if(isMember && amount > MIN_PURCHASE_AMOUNT){
//         console.log("You are eligible for discount !")
//     }
     
//     else if(!isMember){
//          console.log("Only members can avail the discount for purchae above 500$ ")
//     }

//     else{
//         console.log("Discount is only applicable on a purchse above 500$ !")
//     }
//  };

//  isEligibleForDiscount(true,600);

//4:

// const peopleAtParty=[
//     {name:"VIRAT KOHLI",isPapa:false},
//     {name:"SHUBHMAN GILL",isPapa:false},
//     {name:"ROHIT SHARMA",isPapa:true},
//     {name:"KL RAHUL",isPapa:false},
//     {name:"ISHAN KISHAN",isPapa:false},
// ];

// function findPapa(){
//     for(i = 0 ; i < peopleAtParty.length ; i++){
//         const people = peopleAtParty[i];

//         if(people.isPapa){
//             console.log(people.name + " IS PAPA !")
//         }
//     }
// };

// findPapa()

//5:

// const array1 = [1, 2, 3, 4, 5];
// const  array2 = [4, 5, 6, 7, 8];

// function findIntersection(arr1, arr2){
//     let intersection = [];

//     for(let number of arr1){
//         if(arr2.includes(number)) intersection.push(number);
//     };

//     console.log(intersection);
// }

//6:
// findIntersection(array1,array2);

// function findSum(number){
//     let sum = 0
//     for(i=0 ; i < number ; i++) sum += i 

//     return sum 
// };

// console.log(findSum(10))

//7:

// const chatMessages =  ["Hey, how are you?", "I miss you!", "Let's catch up soon!", "Good morning!"]

// function searchMessages(messages,keyword){
//     let MatchedText = []
//     for(let message of messages){
//         if(message.toLowerCase().includes(keyword.toLowerCase())){
//             MatchedText.push(message)
//         };
//     };

//     return MatchedText
// };

// console.log(searchMessages(chatMessages,"You"));

//8:

// const numbers = [12, 45, 23, 67, 34]

// function findTheLargest(arr){
//     let largest = arr[0]
//     for(i= 1 ; i < arr.length ; i++){
//         if(arr[i] > largest){
//             largest = arr[i]
//         };
//     };

//     return largest;
// };

// console.log(findTheLargest(numbers));

//9:

// function Factorial(number){
//     if(number === 0) return 1
//     return number * Factorial(number - 1)
// };

// console.log(Factorial(5));

//10:
// function fibonacci(number){
//     if(number === 0) return 0
//     else if(number === 1) return 1

//     return fibonacci(number - 1) + fibonacci(number - 2)
// }

// console.log(fibonacci(7))

//11:

// function findDuplicate(numbers){
//     let obj = {}
//     for(let i = 0 ; i < numbers.length ; i++){
//         if (obj[numbers[i]]) return numbers[i]
//         else obj[numbers[i]] = 1
//     }
// }

// const numbers = [1, 2, 3, 4, 5, 1]
// console.log(findDuplicate(numbers))

//13:
// const library = ["Atomic Habits","A Tale of Two Cities", "Great Expectations", "Moby Dick", "Pride and Prejudice"]

// function Search(books , keyword){
//     let left = 0
//     let right = books.length - 1

//     while(left <= right){
//         const mid = Math.floor((left + right) / 2)

//         if(books[mid] === keyword){
//             return mid 
//         } else if(books[mid] < keyword){
//             left = mid + 1
//         } else{
//             right = mid - 1
//         }
//     }

//     return -1 
// }

// const sortedLibrary = library.sort(); 

// console.log(Search(sortedLibrary,"Moby Dick"))

//14:
// const StockPrices = [100, 105, 102, 110, 115]
    
//   const threshold = 5;
// function predictStockChange(prices){
//     for(let i = 1; i< prices.length; i++){
//        const priceChange = (prices[i] - prices[i-1])

//        if(priceChange >= threshold){
//         console.log("Stock is going up !")
//        }
//        else{
//         console.log("Stock is stable !")
//        }
//     }
// }

// predictStockChange(StockPrices);

//15:
// const numbers = [34, 18, 19, 100, 33, 28, 11, 20, 38, 30, 23]

// function findLargestAndSmallest(arr){
//     let Largest = arr[0]
//     let Smallest =  arr[0]

//     for(let i = 1 ; i < arr.length ;i++){
//         if(arr[i] > Largest)  Largest = arr[i]
//    else if(arr[i] < Smallest)  Smallest = arr[i]
//     }

//     return{
//         Smallest,
//         Largest
//     }
// }

// console.log(findLargestAndSmallest(numbers))

//16:
// const numbers = [1, 2, 2, 3, 4, 4, 5]

// function removeDuplicate(arr){
//     let uniqueArray = []

//     for(let i = 0 ; i < arr.length ; i++){
//         if(!uniqueArray.includes(arr[i])){
//             uniqueArray.push(arr[i])
//         };
//     };

//     return uniqueArray;
// };

// console.log(removeDuplicate(numbers))

//17:
// const originalString = "YEduu"

// function reverseString(string){
//     let reversestring = ''
//     for(let i = string.length - 1 ; i >= 0 ; i--){
//         reversestring = reversestring + string[i]
//     }

//     return reversestring
// }

// console.log(reverseString(originalString))

//18:
// const obj1 = {a:1,b:2}
// const obj2 = {c:3,d:4}

// function mergeObjects(object1, object2){
//     let mergedObject = {}
//     for(let key in object1){
//         mergedObject[key] = object1[key]
//     };

//     for(let key in object2){
//         mergedObject[key] = object2[key]
//     };

//     return mergedObject
// };

// console.log(mergeObjects(obj1,obj2));

//19:
// function capitalizeSentence(sentence){
//     let words = sentence.split(' ')
//     for(let i = 0 ; i < words ;i++){
//         words = words[i][0].toUpperCase()
//     }

//     return words.join( ' ')
// }

// const sentence = "Hello World"

// console.log(capitalizeSentence(sentence))

//20:
// function findSecondMax(array){
//     let max = 0;
//     let secondMax = 0;

//     for(let i = 0 ; i < array.length ; i++){
//         if(array[i] > max){
//             secondMax = max
//             max = array[i]
//         }

//         else if(array[i] > secondMax && secondMax != max){
//             secondMax = array[i]
//         }
//     };

//     return secondMax
// }

// const numbers = [38,11,1,4,6,7]

// console.log(findSecondMax(numbers))

//21:

// const cart = [{ price: 100, quantity: 2 }, { price: 200, quantity: 1 }, { price: 50, quantity: 4 }]

// function calculateTotalCost(shoppingCart){
//     let totalCost = 0

//     for(let item in shoppingCart){
//         totalCost += shoppingCart[item].price * shoppingCart[item].quantity
//     }

//     return console.log("Your bill is : "+totalCost+"$")
// }

// // console.log(calculateTotalCost(cart))

// calculateTotalCost(cart)

