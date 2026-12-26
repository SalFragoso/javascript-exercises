const repeatString = function(phrase, numLoops) {

    let returnStr = '';

    if (numLoops < 0) {
        return 'ERROR'
    }

    for(let i = 0; i < numLoops; i++) {
        returnStr += phrase;
    }

    return returnStr;
};

// Do not edit below this line
module.exports = repeatString;
