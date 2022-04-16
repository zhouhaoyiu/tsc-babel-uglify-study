"use strict";

require("core-js/modules/es.object.define-property.js");

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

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
var A = /*#__PURE__*/function () {
  function A(a) {
    _classCallCheck(this, A);

    _defineProperty(this, "flag", 0);

    this.str = a;
  }

  _createClass(A, [{
    key: "iterator",
    value: function iterator() {
      if (this.flag === this.str.length) {
        this.flag = 0;
      }

      ;
      return this.str[this.flag++];
    }
  }]);

  return A;
}();

var a = new A('bar');
console.log(a.iterator());
console.log(a.iterator());
console.log(a.iterator());
console.log(a.iterator());
console.log(a.iterator());