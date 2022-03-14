(() => {
  const idioms = ["\u8BD7\u60C5\u753B\u610F", "\u4E00\u56E2\u548C\u6C14", "\u5357\u6765\u5317\u5F80", "\u843D\u82B1\u6D41\u6C34"];
  const oCharCellGroup = document.querySelector(".char-cell-group");
  const oBlanks = document.querySelectorAll(
    ".blank-cell-group .cell-item .wrapper"
  );

  let charCollection = []; // 存储所有的字符
  let charAreas = []; // 存储所有的字符区域
  let blankAreas = []; // 存储所有的空白区域
  let resArr = [undefined, undefined, undefined, undefined]; // 存储所有的结果
  let oChars = null;
  let startX = 0; // 开始坐标
  let startY = 0; // 开始坐标
  let cellX = 0; // 当前坐标
  let cellY = 0; // 当前坐标
  let mouseX = 0; // 鼠标坐标
  let mouseY = 0; // 鼠标坐标

  const init = () => {
    charCollection = formatCharsArr();
    render();

    oChars = oCharCellGroup.querySelectorAll(".cell-item .wrapper");
    getAreas(oBlanks, blankAreas);
    console.log(blankAreas);
    getAreas(oChars, charAreas);
    bindEvent();
  }; // 初始化

  function render() {
    let list = "";
    charCollection.forEach((char, index) => {
      // 循环渲染字符
      list += charCellTpl(char, index);
    });
    oCharCellGroup.innerHTML = list; // 渲染字符
  }

  function bindEvent() {
    let oChar = null; // 当前拖动的字
    for (let i = 0; i < oChars.length; i++) {
      oChar = oChars[i]; // 当前拖动的字
      oChar.addEventListener("touchstart", handleTouchStart, {
        passive: false,
      }); // 手指按下
      oChar.addEventListener("touchmove", handleTouchMove, {
        passive: false,
      }); // 手指移动
      oChar.addEventListener("touchend", handleTouchEnd, {
        passive: false,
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

    const moveX = e.touches[0].clientX; // 获取移动时的X坐标
    const moveY = e.touches[0].clientY; // 获取移动时的Y坐标

    cellX = moveX - mouseX; // 获取移动后的X坐标
    cellY = moveY - mouseY; // 获取移动后的Y坐标

    setPosition(this, { x: cellX, y: cellY }); // 设置当前元素的left值和top值
  }

  function handleTouchEnd(e) {
    const blankWidth = oBlanks[0].offsetWidth; // 获取空白区域的宽度
    const blankHeight = oBlanks[0].offsetHeight; // 获取空白区域的高度

    for (let i = 0; i < blankAreas.length; i++) {
      if (resArr[i] !== undefined) {
        continue;
      }
      let { startX, startY } = blankAreas[i];

      if (
        (cellX > startX &&
          cellX < startX + blankWidth / 2 &&
          cellY > startY &&
          cellY < startY + blankHeight / 2) |
        (cellX + blankWidth > startX + blankWidth / 2 &&
          cellX + blankWidth < startX + blankWidth &&
          cellY > startY &&
          cellY < startY + blankHeight / 2)
      ) {
        setPosition(this, {
          x: startX,
          y: startY,
        });
        setResArr(this, i);

        if (!resArr.includes(undefined)) {
          setTimeout(() => {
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
    const _index = Number(this.dataset.index); // 获取当前元素的索引
    const charArea = charAreas[_index]; // 获取当前元素的区域

    setPosition(this, {
      x: charArea.startX,
      y: charArea.startY,
    });
    this.style.left = charArea.startX / 10 + "rem"; // 设置当前元素的left值
    this.style.top = charArea.startY / 10 + "rem"; // 设置当前元素的top值
  }

  function getAreas(domCollection, arrWrapper) {
    let startX = 0;
    let startY = 0;
    let oItem = null;

    for (let i = 0; i < domCollection.length; i++) {
      oItem = domCollection[i];
      startX = oItem.offsetLeft;
      startY = oItem.offsetTop;

      arrWrapper.push({
        startX,
        startY,
      });
    }
  }

  function formatCharsArr() {
    let _arr = [];
    idioms.forEach((item) => {
      _arr = _arr.concat(item.split(""));
    });
    return _arr.sort(randomSort);
  }

  function randomSort(a, b) {
    return Math.random() > 0.5 ? -1 : 1;
  }

  function charCellTpl(char, index) {
    return `<div class="cell-item">
        <div class="wrapper" data-index="${index}">${char}</div>
      </div>`;
  }

  function setPosition(el, { x, y }) {
    el.style.left = x / 10 + "rem";
    el.style.top = y / 10 + "rem";
  }

  function resetPosition() {
    resArr.forEach((item) => {
      const el = item.el;
      const index = Number(el.dataset.index);
      const { startX, startY } = charAreas[index];

      setPosition(el, {
        x: startX,
        y: startY,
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
      char: el.innerHTML,
      el,
    };
  }

  function checkResult() {
    let idiom = "";

    resArr.forEach((item) => {
      idiom += item.char;
    });

    return idioms.find((item) => item === idiom);
  }

  init();
})();