const sumAll = function(first, second) {

    if(!(Number.isInteger(first) && first >= 0 && Number.isInteger(second) && second >= 0)){
        return 'ERROR'
    }

    let sum = 0;
    let bigger;
    let smaller;

    if (first > second) {
        bigger = first;
        smaller = second;
    }

    else{
        bigger = second;
        smaller = first;
    }

    for(let i = smaller;i <= bigger; i++) {
        sum+= i;
    }

    return sum;
};

// Do not edit below this line
module.exports = sumAll;
