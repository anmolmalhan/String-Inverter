function reverseString (string){
  return string.split("").reverse().join("");
};
console.log(reverseString("hello"));
console.log(reverseString("Howdy"));
console.log(reverseString("Greetings from Earth"));


//Great thing is that if you give space between the inverted commas of split and join then you see that javascript only reverse the words not the specfic word 
