// function simplePoller(queryFn, callback) {
//   let wait = 1500;

//   function poll() {
//     if (queryFn()) {
//       console.log('poll');
//       callback();
//     }
//     else {
//       console.log('wait', wait + 'ms');
//       setTimeout(poll, wait);
//       wait = wait * 1.5;
//     }
//   }

//   setTimeout(poll, 1000);
// }
// function queryFn() {
//   return Math.random() > 0.5;
// }

// function callback() {
//   console.log('callback');
// }
// simplePoller(queryFn, callback);

// const prizeList = [{
//   prizeID: "2412dwe",//唯一标识
//   count: 1,
//   name: "奖励1"
// }, {
//   prizeID: 'fsd2344',
//   count: 1,
//   name: "奖励2"
// }, {
//   prizeID: "2412dwe",
//   count: 2,
//   name: "奖励1"
// }]

// // 合并相同prizeId的奖励
// function prizeListArr(arr){
//   let _arr = [];
//   arr.forEach(i => {
//     let ele = _arr.find(e => e.prizeID === i.prizeID);
//     if(ele){
//       ele.count += i.count;
//     }else{
//       _arr.push(i);
//     }
//   });
//   return _arr;
// }
// console.log(prizeListArr(prizeList))

arr = '[\"https://image.irealcare.com/images/shopping/护心[计划]_01.jpg\",\"https://image.irealcare.com/images/shopping/护心计划_02.jpg\"]'
let ee = arr.replace("'", "").slice(1, -1)
ff = ee.split(',')
// function getUrl(string) {
//   let arr = string.split(',');
//   let _arr = [];
//   arr.forEach(i => {
//     i = i.replace(/\[|\]|\"/g, '');
//     _arr.push(i);
//   });
//   return _arr;
// }
// console.log(getUrl(arr))
console.log(typeof arr)
console.log(ff)
console.log(typeof JSON.parse(arr))



const data = [{
  stage: "持久化",
  events: [
    {
      date: "2021-10-13",
      count: 24,
      desc: "具体技术名称"
    },
    {
      date: "2021-10-14",
      count: 24,
      desc: "具体技术名称"
    },
  ],
}];

function compileData(datas) {
  // const data = datas.map(item => {
  //   const { stage, events } = item;
  //   return compileEvents(stage, events);
  // })
  const data = datas[0]
  const { stage, events } = data;
  return compileEvents(stage, events);
}


function compileEvents(stage, events) {
  let _arr = []
  for (let event of events) {
    const { date, count, desc } = event;
    _arr.push([stage, date, count, desc])
  }
  return _arr;
}


// 监听ctrl长按

// document.addEventListener('keydown', function (e) {
//   if (e.keyCode === 17) {
//     console.log('ctrl')
//   }
// })

const a = 79
console.log(a.toString(9))