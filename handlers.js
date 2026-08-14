// Toggles the style with name styleName on the tag, with either the value or
// the default value.
function toggleStyle(el, styleName, value) {
  // If the current value is the empty string, set it to `value`.
  // Otherwise reset it to the empty string.
  if (el.style[styleName] === "") {
    el.style[styleName] = value;
  } else {
    el.style[styleName] = "";
  }
}

function onFormSubmit(e) {
  // Prevent the form from actually submitting
  e.preventDefault();
  var form = e.target;
  // Named form controls can be accessed directly on the form object
  var a1 = form.foo.value;
  var b1 = form.bar.value;
  document.getElementById("response").textContent = a1 + " " + b1;
}

function formAlert(e) {
  // The click target is the button, so go up to its containing form
  var form = e.target.form;
  var a1 = form.foo.value;
  var b1 = form.bar.value;
  alert("foo: " + a1 + "\nbar: " + b1);
}

function toggleBox(e) {
  var box = document.getElementById("box");
  // Toggle the display style between "" (visible) and "none"
  toggleStyle(box, "display", "none");
}

function rotateColors(e) {
  var box = document.getElementById("box");
  var current = box.style.backgroundColor;

  // 1. Immediate manual color change on click
  if (current === "red") {
    box.style.backgroundColor = "blue";
  } else if (current === "blue") {
    box.style.backgroundColor = "green";
  } else {
    // covers empty string and "green"
    box.style.backgroundColor = "red";
  }

  // 2. After 4 seconds → change to blue
  setTimeout(function() {
    box.style.backgroundColor = "blue";
  }, 4000);
}

function onTagButtonClick(e) {
  var el = e.target;
  var tagsEl = document.getElementById("tags");
  if (el.id === "b-button") {
    // Toggle color of every <b> inside #tags
    var bs = tagsEl.getElementsByTagName("b");
    for (var i = 0; i < bs.length; i++) {
      toggleStyle(bs[i], "color", "red");
    }
  } else if (el.id === "i-button") {
    // Toggle background-color of every <i> inside #tags
    var is = tagsEl.getElementsByTagName("i");
    for (var i = 0; i < is.length; i++) {
      toggleStyle(is[i], "backgroundColor", "gray");
    }
  } else if (el.id === "u-button") {
    // Toggle border of every <u> inside #tags
    var us = tagsEl.getElementsByTagName("u");
    for (var i = 0; i < us.length; i++) {
      toggleStyle(us[i], "border", "1px solid blue");
    }
  }
}

function initCanvas() {
  var c = document.getElementById("canvas");
  var ctx = c.getContext("2d");
  // Fill the whole canvas with light gray
  ctx.fillStyle = "#ddd";
  ctx.fillRect(0, 0, c.width, c.height);
}

function randomColor() {
  var r = (Math.random() * 256 | 0).toString(16);
  var g = (Math.random() * 256 | 0).toString(16);
  var b = (Math.random() * 256 | 0).toString(16);
  return "#" + r + g + b;
}

function drawBox(e) {
  var c = document.getElementById("canvas");
  var ctx = c.getContext("2d");
  var mouseX = e.offsetX;
  var mouseY = e.offsetY;
  // Random width ∈ [50, 200], height ∈ [50, 100]
  var width = 50 + Math.random() * 150;
  var height = 50 + Math.random() * 50;
  // Center the rectangle around the click point
  var x = mouseX - width / 2;
  var y = mouseY - height / 2;
  ctx.fillStyle = randomColor();
  ctx.fillRect(x, y, width, height);
}
