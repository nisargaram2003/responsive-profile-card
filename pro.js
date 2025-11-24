//1.Reverse a string using loop (without .reverse()).

// function reverseString(str){
//     let reversed = ""
//     for (let i=str.length-1; i>=0 ;i--){
//         reversed +=str[i]
//     }
//     return reversed
// }
// console.log(reverseString("nisarga"))

//---------------------------------------------------------------------

// 2.Check if a string is palindrome.


// function isPalindrome(str){
//     let reversed=""

//     for(let i=str.length-1 ; i>=0 ; i--){
//         reversed += str[i]
//     }
   
    
//     if(str === reversed){
//         return "palindrome"
//     }else{
//         return "not palindrome"
//     }
// }
// console.log(isPalindrome("madam"));
// console.log(isPalindrome("nisarga"));

//------------------------------------------------------------------------------------------

// function vowelConsonants(str){
//     let vowels =0
//     let consonants=0

//     const vowelList = "aeiouAEIOU"
//     for(let i=0; i<str.length; i++){
//         let char = str[i]
//         if(
//             (char>='a' && char <='z')||
//             (char>'A' && char<='Z')
//         ){
//             if(vowelList.includes(char)){
//                 vowels++
//             }else{
//                 consonants++
//             }
//         }
//     }
//     return {vowels,consonants}
// }
// console.log(vowelConsonants("nisarga"));

//-------------------------------------------------------------------------------------------------

//4.Find frequency of each character in a string.
 
// function freqency(str){
//     let freq = {}
//     for(let i=0 ; i<str.length; i++){
//         let ch = str[i]
//         if (freq[ch]){
//             freq[ch]++
//         }else{
//             freq[ch]=1
//         }
//     }
//     return freq
// }
// console.log(freqency("hello"))
//------------------------------------------------------------------------

//5.Convert first letter of each word to uppercase.
// function capitalize(str){
//     let words =str.split(" ")
//     let result = []
//     for(let i=0; i<words.length;i++){
//         let word= words[i]
//         let capitalized = word[0].toUpperCase()+ word.slice(1).toLowerCase()
//         result.push(capitalized)
//     }
//     return result.join(" ")
// }
// console.log(capitalize("my name is nisarga"));

//----------------------------------------------------------------------------------------------

//6. Remove whitespace from a string

// function removeWhiteSpaces(str){
//     let result=""
//     for(let i=0;i<str.length;i++){
//         if(str[i] !== " "){
//             result+=str[i]
//         }
//     }
//     return result
// }
// console.log(removeWhiteSpaces("hello world"))


//----------------------------------------------------------------------------------
//7.Count words in a sentence.

// function countWords(str){
//     let words = str.trim().split(" ")
//     let count = 0

//     for(let i=0; i < words.length; i++){
//         if(words[i] !== ""){
//             count++
//         }
//     }
//     return count
// }
// console.log(countWords("hello world"));
// console.log(countWords("  my name is    Nisarga    "));

//---------------------------------------------------------------------------------

//8.Find longest word in a sentence

// function longestWord(str){
//     let words = str.split(" ")
//     let longest = ""
//     for(let i=0; i<words.length; i++){
//         if(words[i].length > longest.length){
//             longest = words[i]
//         }
//     }
//     return longest;
// }
// console.log(longestWord(" i am learning javascript"));

//----------------------------------------------------------------------

// 9. Compare two strings without using ==.
 
// function comapreStrings(str1,str2){
//     if(str1.length !== str1.length){
//         return false
//     }

//     for(let i=0;i<str1.length;i++){
//         if(str1[i] !== str2[i]){
//             return false
//         }
//     }
//     return true
// }

// console.log(comapreStrings("hello", "hello"))
// console.log(comapreStrings("hello", "Hello"))
// console.log(comapreStrings("hello", ""))
// console.log(comapreStrings("hello", "nisarga"))

//------------------------------------------------------------------

//10.Find number of occurrences of a substring inside a string.
