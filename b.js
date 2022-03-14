function simplePoller(queryFn, callback) {
  let wait = 1000;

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
  poll();
}
function queryFn() {
  return Math.random() > 0.5;
}

function callback() {
  console.log('callback');
}
simplePoller(queryFn, callback);

