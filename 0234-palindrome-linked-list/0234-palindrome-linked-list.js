
var isPalindrome = function(head) {
    let arr = [];

    while (head !== null) {
        arr.push(head.val);
        head = head.next;
    }

    let rev = [...arr].reverse();

    return arr.every((value, index) => value === rev[index]);
};
