function simplePoller(queryFn, callback) {
  let wait = 1500;

  function poll() {
    if (queryFn()) {
      console.log('poll');
      callback();
    }
    else {
      console.log('wait', wait + 'ms');
      setTimeout(poll, wait);
      wait = wait * 1.5;
    }
  }

  setTimeout(poll, 1000);
}
function queryFn() {
  return Math.random() > 0.5;
}

function callback() {
  console.log('callback');
}
simplePoller(queryFn, callback);

const prizeList = [{
  prizeID: "2412dwe",//唯一标识
  count: 1,
  name: "奖励1"
}, {
  prizeID: 'fsd2344',
  count: 1,
  name: "奖励2"
}, {
  prizeID: "2412dwe",
  count: 2,
  name: "奖励1"
}]

// 合并相同prizeId的奖励
function prizeListArr(arr){
  let _arr = [];
  arr.forEach(i => {
    let ele = _arr.find(e => e.prizeID === i.prizeID);
    if(ele){
      ele.count += i.count;
    }else{
      _arr.push(i);
    }
  });
  return _arr;
}
console.log(prizeListArr(prizeList))