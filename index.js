function checkValidChar(name) {
  const allAlphabet = /[^A-Za-z ]/;
  if (allAlphabet.test(name)) {
    return `Input provided is not a valid name`;
  } else {
    return name.trim();
  }
}

export function hideName(name) {
  checkValidChar(name);

  // Convert name to array.
  const nameArray = name.split(" ");

  // Check if there are more than one element.
  const fullNameLength = nameArray.length;
  if (fullNameLength === 1) {
    return `Input provided is not a valid name`;
  } 
  
  //  Get first letter of surname and capitalize, re-assign as last element of array.
  const surname = nameArray[fullNameLength - 1];
  const firstLetterSurname = surname.slice(0,1).toUpperCase();
  nameArray[fullNameLength - 1] = (firstLetterSurname + ".");

  // Get first name/s and capitalize.
  for (let i = 0; i < (fullNameLength - 1); i++) {
    const firstName = nameArray[i];
    const firstTwoLetters = firstName.slice(0,2).toUpperCase();
    const lastLetter = firstName.slice(-1).toUpperCase();
    let hiddenFirstName;

    const firstNameLength = firstName.length;
    let asterisk = "*";

    if (firstNameLength <= 3) {
      hiddenFirstName = firstTwoLetters + lastLetter;
    } else {
      let numberAsterisk = firstNameLength - 3;
      asterisk = asterisk.repeat(numberAsterisk);
      hiddenFirstName = firstTwoLetters + asterisk + lastLetter; 
    }
    nameArray[i] = hiddenFirstName;
  }
  return nameArray.join(' ');
}