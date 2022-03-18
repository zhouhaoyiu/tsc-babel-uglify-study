Function.prototype.before = function (cb) {

  console.log(this); // function test1() {    // console.log('test1');    return 'AOP'; }
  console.log(cb)   //  () => {    // console.log('before');  }
  var _self = this;
  return function () {
    cb.apply(this, arguments);
    return _self.apply(this, arguments);
  }
}

Function.prototype.after = function (cb) {
  console.log(this); // function () {    cb.apply(this, arguments);    return _self.apply(this, arguments);  }
  console.log(cb) // () => {    // console.log('after');  }

  var _self = this;
  return function () {
    console.log(this)  // window
    var result = _self.apply(this, arguments);  // 执行了before返回的函数 输出了before的cb 并且返回了test1中的执行
    console.log(result) // AOP
    cb.apply(this, arguments); // 执行了after的cb
    return result;
  }
}

function test1() {
  // console.log('test1');

  return 'AOP';
}

const res = test1.before(() => {
  console.log('before');
}).after(() => {
  // console.log('after');
})() // after返回的也是一个函数，所以需要执行

// console.log("Res", res)




Function.prototype.test1 = function () { console.log(this) }

function FF(){
  this.a = 1
  return {
    b: 2,
    c: 3
  }
}

let ff = new FF()
console.log(ff)