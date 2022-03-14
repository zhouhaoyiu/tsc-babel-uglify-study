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

