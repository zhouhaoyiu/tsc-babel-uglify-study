"use strict";
// let a = {
//   b: "123",
//   c: "aaa2",
//   d: {
//     e: "qqq",
//     f: "xxx",
//     g: {
//       h: "zzz",
//       qqq: {
//         aa: "bbb",
//       },
//       i: "yyy",
//     },
//   },
// };
// let b = {
//   b: "BBB",
//   c: "CCC",
//   d: {
//     e: "EEE",
//     f: "FFF",
//   },
// };
// let str1 = `a{a.b}aa{a.c}aaa{a.d.e}c{a.d.g.h}d{a.d.g.qqq.aa}`;
// let str2 = `a{b.b}AAA{b.c}BBB{b.d.f}c`;
// function funcReplace(str: string, obj: any) {
//   let reg = /\{([^\{\}]+)\}/g;
//   let arr = str.match(reg);
//   if (arr) {
//     arr.forEach((item: string) => {
//       let key = item.replace(/\{|\}/g, "").substring(2);
//       let keyArr = key.split(".");
//       if (keyArr.length > 1) {
//         let value = keyArr.reduce((prev: any, next: any) => {
//           return prev[next];
//         }, obj);
//         str = str.replace(item, value);
//       } else {
//         let value = obj[key[0]];
//         str = str.replace(item, value);
//       }
//     });
//   }
//   return str;
// }
// console.log(funcReplace(str1, a), funcReplace(str2, b));
var A = /** @class */ (function () {
    function A(a) {
        this.flag = 0;
        this.str = a;
    }
    A.prototype.iterator = function () {
        if (this.flag === this.str.length) {
            this.flag = 0;
        }
        ;
        return this.str[this.flag++];
    };
    return A;
}());
var a = new A('bar');
console.log(a.iterator());
console.log(a.iterator());
console.log(a.iterator());
console.log(a.iterator());
console.log(a.iterator());
