"use strict";

require("core-js/modules/es.array.for-each.js");

require("core-js/modules/es.object.to-string.js");

require("core-js/modules/web.dom-collections.for-each.js");

require("core-js/modules/es.array.includes.js");

require("core-js/modules/es.string.includes.js");

require("core-js/modules/web.timers.js");

require("core-js/modules/es.number.constructor.js");

require("core-js/modules/es.array.concat.js");

require("core-js/modules/es.regexp.exec.js");

require("core-js/modules/es.string.split.js");

require("core-js/modules/es.array.sort.js");

require("core-js/modules/es.array.find.js");

(function () {
  var idioms = ["诗情画意", "一团和气", "南来北往", "落花流水"];
  var oCharCellGroup = document.querySelector(".char-cell-group");
  var oBlanks = document.querySelectorAll(".blank-cell-group .cell-item .wrapper");
  var charCollection = []; // 存储所有的字符

  var charAreas = []; // 存储所有的字符区域

  var blankAreas = []; // 存储所有的空白区域

  var resArr = [undefined, undefined, undefined, undefined]; // 存储所有的结果

  var oChars = null;
  var startX = 0; // 开始坐标

  var startY = 0; // 开始坐标

  var cellX = 0; // 当前坐标

  var cellY = 0; // 当前坐标

  var mouseX = 0; // 鼠标坐标

  var mouseY = 0; // 鼠标坐标

  var init = function init() {
    charCollection = formatCharsArr();
    render();
    oChars = oCharCellGroup.querySelectorAll(".cell-item .wrapper");
    getAreas(oBlanks, blankAreas);
    console.log(blankAreas);
    getAreas(oChars, charAreas);
    bindEvent();
  }; // 初始化


  function render() {
    var list = "";
    charCollection.forEach(function (_char, index) {
      // 循环渲染字符
      list += charCellTpl(_char, index);
    });
    oCharCellGroup.innerHTML = list; // 渲染字符
  }

  function bindEvent() {
    var oChar = null; // 当前拖动的字

    for (var i = 0; i < oChars.length; i++) {
      oChar = oChars[i]; // 当前拖动的字

      oChar.addEventListener("touchstart", handleTouchStart, {
        passive: false
      }); // 手指按下

      oChar.addEventListener("touchmove", handleTouchMove, {
        passive: false
      }); // 手指移动

      oChar.addEventListener("touchend", handleTouchEnd, {
        passive: false
      }); // 手指抬起
    }
  }

  function handleTouchStart(e) {
    cellW = this.offsetWidth; //获取当前元素的宽度

    cellH = this.offsetHeight; //获取当前元素的高度

    cellX = this.offsetLeft; //获取当前元素距离左边的距离

    cellY = this.offsetTop; // 获取当前元素距离顶部的距离

    startX = e.touches[0].clientX; // 获取点击时的X坐标

    startY = e.touches[0].clientY; // 获取点击时的Y坐标

    mouseX = startX - cellX; // 获取鼠标相对于当前元素的X坐标

    mouseY = startY - cellY; // 获取鼠标相对于当前元素的Y坐标

    this.style.width = cellW / 10 + "rem"; // 设置当前元素的宽度

    this.style.height = cellH / 10 + "rem"; // 设置当前元素的高度

    this.style.position = "fixed"; // 设置当前元素的定位

    this.style.left = cellX / 10 + "rem"; // 设置当前元素的left值

    this.style.top = cellY / 10 + "rem"; // 设置当前元素的top值
  }

  function handleTouchMove(e) {
    e.preventDefault(); // 阻止默认事件

    var moveX = e.touches[0].clientX; // 获取移动时的X坐标

    var moveY = e.touches[0].clientY; // 获取移动时的Y坐标

    cellX = moveX - mouseX; // 获取移动后的X坐标

    cellY = moveY - mouseY; // 获取移动后的Y坐标

    setPosition(this, {
      x: cellX,
      y: cellY
    }); // 设置当前元素的left值和top值
  }

  function handleTouchEnd(e) {
    var blankWidth = oBlanks[0].offsetWidth; // 获取空白区域的宽度

    var blankHeight = oBlanks[0].offsetHeight; // 获取空白区域的高度

    for (var i = 0; i < blankAreas.length; i++) {
      if (resArr[i] !== undefined) {
        continue;
      }

      var _blankAreas$i = blankAreas[i],
          _startX = _blankAreas$i.startX,
          _startY = _blankAreas$i.startY;

      if ((cellX > _startX && cellX < _startX + blankWidth / 2 && cellY > _startY && cellY < _startY + blankHeight / 2) | (cellX + blankWidth > _startX + blankWidth / 2 && cellX + blankWidth < _startX + blankWidth && cellY > _startY && cellY < _startY + blankHeight / 2)) {
        setPosition(this, {
          x: _startX,
          y: _startY
        });
        setResArr(this, i);

        if (!resArr.includes(undefined)) {
          setTimeout(function () {
            if (checkResult()) {
              alert("恭喜你，答对了！");
            } else {
              alert("很遗憾，答错了！");
            }

            resetPosition();
          }, 1000);
        }

        return;
      }
    }

    var _index = Number(this.dataset.index); // 获取当前元素的索引


    var charArea = charAreas[_index]; // 获取当前元素的区域

    setPosition(this, {
      x: charArea.startX,
      y: charArea.startY
    });
    this.style.left = charArea.startX / 10 + "rem"; // 设置当前元素的left值

    this.style.top = charArea.startY / 10 + "rem"; // 设置当前元素的top值
  }

  function getAreas(domCollection, arrWrapper) {
    var startX = 0;
    var startY = 0;
    var oItem = null;

    for (var i = 0; i < domCollection.length; i++) {
      oItem = domCollection[i];
      startX = oItem.offsetLeft;
      startY = oItem.offsetTop;
      arrWrapper.push({
        startX: startX,
        startY: startY
      });
    }
  }

  function formatCharsArr() {
    var _arr = [];
    idioms.forEach(function (item) {
      _arr = _arr.concat(item.split(""));
    });
    return _arr.sort(randomSort);
  }

  function randomSort(a, b) {
    return Math.random() > 0.5 ? -1 : 1;
  }

  function charCellTpl(_char2, index) {
    return "<div class=\"cell-item\">\n        <div class=\"wrapper\" data-index=\"".concat(index, "\">").concat(_char2, "</div>\n      </div>");
  }

  function setPosition(el, _ref) {
    var x = _ref.x,
        y = _ref.y;
    el.style.left = x / 10 + "rem";
    el.style.top = y / 10 + "rem";
  }

  function resetPosition() {
    resArr.forEach(function (item) {
      var el = item.el;
      var index = Number(el.dataset.index);
      var _charAreas$index = charAreas[index],
          startX = _charAreas$index.startX,
          startY = _charAreas$index.startY;
      setPosition(el, {
        x: startX,
        y: startY
      });
    });
    resArr = []; // 存储所有的结果

    startX = 0; // 开始坐标

    startY = 0; // 开始坐标

    cellX = 0; // 当前坐标

    cellY = 0; // 当前坐标

    mouseX = 0; // 鼠标坐标

    mouseY = 0; // 鼠标坐标
  }

  function setResArr(el, index) {
    resArr[index] = {
      "char": el.innerHTML,
      el: el
    };
  }

  function checkResult() {
    var idiom = "";
    resArr.forEach(function (item) {
      idiom += item["char"];
    });
    return idioms.find(function (item) {
      return item === idiom;
    });
  }

  init();
})();