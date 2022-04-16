// obj1 = { 'a_bc_def': 1 };
// obj2 = { 'a_bc_def': { 'foo_bar': "a_bc_def" } };
// obj3 = { 'a_bc_def': [{ 'foo_bar': 2 }, { 'goo_xyz': 3 }] };

// function convert(obj) {
//   for (let [key, value] of Object.entries(obj)) {
//     toUpperCase(obj, key, value);
//     if (Array.isArray(value)) {
//       for (let [index, item] of value.entries()) {
//         convert(item);
//       }
//     } else if (typeof value === "object") {
//       convert(value);
//     }
//   }
//   return obj;

//   function toUpperCase(obj, key, value) {
//     Reflect.defineProperty(obj, key.replace(/_(\w)/g, (_, t) => t.toUpperCase()), { value, writable: true, enumerable: true, configurable: true });
//     Reflect.deleteProperty(obj, key);
//   }
// }

// console.log(convert(obj1));
// console.log(convert(obj2));
// console.log(convert(obj3));


// // console.log(JSON.parse(JSON.stringify(obj2).replace(/(\{')[\w]+_(\w)/g, (a, b, c) => a.replace(/_(\w)/g), (_, t) => t.toUpperCase())));
// // console.log(JSON.parse(JSON.stringify(obj1).replace(/(\{')[\w]+_(\w)/g, (a, b, c) => a.replace(/_(\w)/g), (_, t) => t.toUpperCase())));
// // 
// // console.log(JSON.parse(JSON.stringify(obj3).replace(/(\{')[\w]+_(\w)/g, (a, b, c) => a.replace(/_(\w)/g), (_, t) => t.toUpperCase())));

// class LinkedList{
//     constructor(value){
//         this.value = value;
//         this.next = null;
//     }

//     append(value){
//         let current = this;
//         while(current.next){
//             current = current.next;
//         }
//         current.next = new LinkedList(value);
//     }

// }

// let str = "foo"
// let list = new LinkedList();
// str.forEach((item) => { list.append(item) });
// console.log(list)

class A {
    constructor(a) {
        this.str = a;
    }
    flag = 0;

    iterator() {
        if (this.flag === this.str.length) { this.flag = 0; };
        return this.str[this.flag++];
    }
}

function iterator(str) {
    let LinkedList = { head: null };

    let flag = null;

    function append(str) {
        let current = LinkedList.head;
        while (current.next) {
            current = current.next;
        }
        current.next = new Node(str);
    }
    function Node(str) {
        this.str = str;
        this.next = null;
    }
    for (let i = 0; i < str.length; i++) {
        if (!LinkedList.head) {
            LinkedList.head = new Node(str[i]);
        } else {
            append(str[i]);
        }
        if (i === str.length - 1) {
            let current = LinkedList.head;
            while (current.next) {
                current = current.next;
            }
            current.next = LinkedList.head;

        }
    }
    return function () {
        if (!flag) {
            flag = LinkedList.head;
        } else {
            flag = flag.next;
        }
        return flag.str;
    };
}
let func = iterator("bar");
console.log(func());
console.log(func());
console.log(func());
console.log(func());
console.log(func());
console.log(func());
console.log(func());
console.log(func());
console.log(func());
console.log(func());
console.log(func());
console.log(func());
console.log(func());
// let a = new A('bar');
// console.log(a.iterator());
// console.log(a.iterator());
// console.log(a.iterator());
// console.log(a.iterator());
// console.log(a.iterator());


