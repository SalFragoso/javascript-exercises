const removeFromArray = function(arr, ...rem) {

    return arr.filter(n => !(rem.includes(n)));
};

// Do not edit below this line
module.exports = removeFromArray;
