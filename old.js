if ("serviceWorker" in navigator) {
  window.addEventListener("load", function() {
    navigator.serviceWorker.register("./sw.js").then(function(registration) {
      if (registration && registration.update) {
        registration.update();
      }
    }).catch(function(err) {
      console.log("SW error:", err);
    });
  });

  var refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", function() {
    if (!refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });
}

var isDark = localStorage.getItem('isDark') === 'true';

window.addEventListener('DOMContentLoaded', function() {
  var hh1 = document.querySelector('.hh1');
  var saved = localStorage.getItem('hh1') || 'no task.';
  if (hh1) hh1.innerText = saved;

  var saving = localStorage.getItem('text') || '<div id="h3">Empty Task!</div>';
  var box = document.getElementById('box');
  if (box) box.innerHTML = saving;

  var users = document.querySelector('.users');
  var savedUser = localStorage.getItem('user');
  if (users) users.textContent = savedUser;

  var user = document.querySelector('.user');
  var bar1 = localStorage.getItem('userbar1');
  var bar2 = localStorage.getItem('userbar2');
  if (user) {
    user.style.opacity = bar1;
    user.style.zIndex = bar2;
  }

  var boxin = document.querySelector('.boxin');
  var tboxin = document.querySelector('.tboxin');
  var boxi = localStorage.getItem('boxin');
  var tboxi = localStorage.getItem('tboxin');
  if (boxin) boxin.style.display = boxi;
  if (tboxin) tboxin.style.display = tboxi;

  update();
});

// Page Auto Transition
var one = document.getElementById('one');
var two = document.getElementById('two');
setTimeout(function() {
  if (one) one.classList.remove('active');
  if (two) two.classList.add('active');
}, 1200);

function clickpage(page) {
  var pages = document.querySelectorAll('.no');
  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.remove('active');
  }
  var targetPage = document.getElementById(page);
  if (targetPage) targetPage.classList.add('active');
  update();
}

function update() {
  var saving = localStorage.getItem('text');
  var boxin = document.querySelector('.boxin');
  var box = document.getElementById('box');
  var task = document.querySelector('.task');
  var tboxin = document.querySelector('.tboxin');
  var user = document.querySelector('.user');
  var users = document.querySelector('.users');

  if (box && saving !== null) box.innerHTML = saving;
  var hh1 = document.querySelector('.hh1');
  var saved = localStorage.getItem('hh1') || 'no task.';
  if (hh1) hh1.innerText = saved;

  var one = localStorage.getItem('user');
  var two = localStorage.getItem('userbar1');
  var three = localStorage.getItem('userbar2');
  var de = localStorage.getItem('tboxin');
  var s = localStorage.getItem('s');
  if (task) task.innerText = s;

  var bo = localStorage.getItem('boxin');
  if (boxin) boxin.style.display = bo;
  if (tboxin) tboxin.style.display = de;
  if (users) users.textContent = one;
  if (user) {
    user.style.opacity = two;
    user.style.zIndex = three;
  }
  applyTheme();
}

function username() {
  var inpp = document.getElementById('inpp').value;
  var user = document.querySelector('.user');
  var users = document.querySelector('.users');
  var options = document.querySelector('.options');

  var boxin = document.querySelector('.boxin');
  var tboxin = document.querySelector('.tboxin');
  boxin.style.backgroundColor = '#5F7664';
  setTimeout(function() {
    boxin.style.backgroundColor = 'white';
  }, 100);

  if (!inpp) {
    var message = document.querySelector('.message');
    var val = document.querySelector('.validator');
    var h2 = document.getElementById('h2');

    h2.innerHTML = "Enter your name to personalize your app!";
    val.style.opacity = 0;
    message.style.height = '80px';
    message.style.boxShadow = '1px 1px 50px red';
    message.style.display = 'block';
    message.style.opacity = 1;
    message.style.top = '500px';
    message.style.zIndex = 999;
    options.style.zIndex = 990;

    setTimeout(function() {
      message.style.display = 'none';
    }, 2500);
    return;
  }

  tboxin.style.display = 'none';
  tboxin.style.zIndex = -2;
  boxin.style.display = 'none';
  localStorage.setItem('boxin', boxin.style.display);
  localStorage.setItem('tboxin', tboxin.style.display);
  user.style.opacity = 0;
  user.style.zIndex = -2;
  users.textContent = "Hi " + inpp + ",";
  localStorage.setItem('user', users.textContent);
  localStorage.setItem('userbar1', user.style.opacity);
  localStorage.setItem('userbar2', user.style.zIndex);
}

function add() {
  var box = document.getElementById('box');
  var input = document.getElementById('inp');
  var inp = input.value;
  update();

  if (!inp || inp === ' ') {
    var message = document.querySelector('.message');
    var val = document.querySelector('.validator');
    var h2 = document.getElementById('h2');

    h2.innerHTML = 'Put task before you add!';
    val.style.opacity = 0;
    message.style.height = '80px';
    message.style.boxShadow = '1px 1px 50px red';
    message.style.display = 'block';
    message.style.position = 'absolute';
    message.style.top = '180px';
    message.style.opacity = 1;
    message.style.zIndex = 999;
    setTimeout(function() {
      message.style.opacity = 0;
      message.style.zIndex = -2;
    }, 3000);
    return;
  }

  var ne = '<div class="item" id="item-row"><span id="text" contentEditable="false">' + inp + '</span> <div class="bo"><button onclick="editor(this)" class="ed">Edit</button><button onclick="del(this)" class="de">Del</button></div></div>';
  var old = box.innerHTML;
  box.innerHTML = ne + old;

  localStorage.setItem('text', box.innerHTML);
  console.log(box.innerHTML.length);
  update();
  input.value = '';

  var item = document.querySelectorAll('.item');
  var total = item.length;
  var hh1 = document.querySelector('.hh1');
  var task = document.querySelector('.task');

  if (total === 0) {
    task.innerText = '0 task.';
    localStorage.setItem('s', task.innerText);
    update();
  }
  if (total === 1) {
    task.innerText = 'task.';
    localStorage.setItem('s', task.innerText);
    update();
  }
  if (total > 1) {
    task.innerText = 'tasks.';
    localStorage.setItem('s', task.innerText);
    update();
  }

  hh1.innerText = total;
  console.log(hh1.innerText);
  localStorage.setItem('hh1', total);
  update();
}

var activebtn = null;
function del(btn) {
  activebtn = btn;
  var message = document.querySelector('.message');
  var val = document.querySelector('.validator');
  var h2 = document.getElementById('h2');
  var clear = document.getElementById('clear');
  message.style.opacity = 1;
  message.style.height = '170px';
  message.style.boxShadow = '1px 1px 50px black';
  clear.style.display = 'none';
  val.style.display = 'flex';
  val.style.opacity = 1;
  message.style.zIndex = 999;
  h2.textContent = "Are you sure do you want permanently remove this task?";
  console.log('Are you sure do you want permanently remove this task?');
}

function dele() {
  if (activebtn) {
    activebtn.parentElement.parentElement.remove();
    var box = document.getElementById('box');
    localStorage.setItem('text', box.innerHTML);
  }
  var gain = localStorage.getItem('hh1');
  localStorage.setItem('hh1', gain - 1);
  update();

  var message = document.querySelector('.message');
  message.style.opacity = 0;
  message.style.display = 'block';
  message.style.zIndex = -2;
}
function act() {
  var item = document.querySelectorAll('.item');
  var total = item.length;
  var hh1 = document.querySelector('.hh1');
  var task = document.querySelector('.task');

  if (total === 1) {
    task.innerText = 'task.';
    localStorage.setItem('s', task.innerText);
    update();
  } else if (total > 1) {
    task.innerText = 'tasks.';
    localStorage.setItem('s', task.innerText);
    update();
  }
  update();
}
act();

function op() {
  var message = document.querySelector('.message');
  var clear = document.getElementById('clear');
  clear.style.display = 'none';
  message.style.opacity = 0;
  message.style.zIndex = -2;
}

function digout() {
  var come = localStorage.getItem('text');
  console.log(come);
  update();
}
digout();

function editor(btn) {
  var one = btn.parentElement;
  var two = one.parentElement;
  var three = two.querySelector('span');
  if (three) {
    three.contentEditable = 'true';
    three.focus();
    var selected = window.getSelection();
    if (three.firstChild) {
      selected.collapse(three.firstChild, three.firstChild.length);
    }
  }
  three.addEventListener('blur', function() {
    var box = document.getElementById('box');
    var saving = localStorage.setItem('text', box.innerHTML);
  });
}

function checkx() {
  var message = document.querySelector('.message');
  var val = document.querySelector('.validator');
  var op = document.querySelector('.options');
  var h2 = document.getElementById('h2');
  var clear = document.getElementById('clear');
  message.style.opacity = 1;
  message.style.height = '170px';
  message.style.boxShadow = '1px 1px 50px black';
  clear.style.display = 'flex';
  val.style.display = 'none';
  message.style.zIndex = 999;
  op.style.zIndex = 990;
  h2.textContent = 'This will delete your all tasks! Are you sure?';
}

function all1() {
  var saving = localStorage.removeItem('text');
  var box = document.getElementById('box');
  var h3 = document.getElementById('h3');
  var hh1 = document.querySelector('.hh1');
  var saved = localStorage.removeItem('hh1');
  box.innerHTML = saving;
  update();
  var clear = document.getElementById('clear');
  clear.style.display = 'none';
  hh1.innerText = 0;
  box.innerHTML = '<div id="h3"> <span class="doo">No tasks yet!</span></div>';
  var doo = document.querySelector('.doo');
  doo.style.fontSize = '20px';
  doo.style.color = 'black';
  op();
}

function change() {
  var user = document.querySelector('.user');
  var boxin = document.querySelector('.boxin');
  var tboxin = document.querySelector('.tboxin');
  var users = document.querySelector('.users');
  var smoke = document.querySelector('.smoke');
  var one = localStorage.removeItem('user');
  var two = localStorage.removeItem('userbar1');
  var three = localStorage.removeItem('userbar2');
  var de = localStorage.removeItem('tboxin');
  var bo = localStorage.removeItem('boxin');

  boxin.style.display = bo;
  tboxin.style.display = de;
  user.style.zIndex = 999;
  smoke.style.zIndex = 990;
  users.textContent = one;
  users.style.opacity = two;
  users.style.zIndex = three;

  username();
  update();
}

function search() {
  var input = document.getElementById('inp2').value.toLowerCase().trim();
  var items = document.querySelectorAll('.item');

  for (var i = 0; i < items.length; i++) {
    var one = items[i];
    var text = one.textContent.toLowerCase();
    one.style.display = text.indexOf(input) !== -1 ? '' : 'none';
  }
}

function ser() {
  var serbox = document.querySelector('.serbox');
  var input = document.getElementById('inp2');
  input.addEventListener('input', search);
  serbox.style.display = 'block';
}

function x() {
  var serbox = document.querySelector('.serbox');
  var search = document.querySelector('.search');
  var input = document.getElementById('inp2');
  serbox.style.display = 'none';
  input.value = '';
}

function applyTheme() {
  var toggle = document.getElementById('toggle');
  var item = document.querySelectorAll('.item');
  var options = document.querySelector('.opin');
  var head = document.querySelector('.head');
  var message = document.querySelector('.message');
  var user = document.querySelector('.user');
  var menuu = document.querySelector('.menuu');
  var th2 = document.querySelectorAll('.th2');
  var so = document.querySelectorAll('.se');
  var op = document.querySelectorAll('.op');

  if (toggle) {
    toggle.style.width = '90px';
    toggle.style.borderRadius = '30px';
  }

  var i;
  if (isDark === true) {
    document.body.style.background = 'linear-gradient(to bottom, #000000, #4D4366)';
    if (options) options.style.background = 'linear-gradient(to bottom right, #000000 20%, #4D4366)';
    if (head) {
      head.style.backgroundColor = 'black';
      head.style.border = '5px solid black';
    }
    if (toggle) {
      toggle.style.boxShadow = '1px 1px 5px white';
      toggle.textContent = 'Day ';
    }
    if (message) message.style.backgroundColor = '#4D4366';
    for (i = 0; i < th2.length; i++) th2[i].style.color = 'white';
    if (user) user.style.backgroundColor = '#1C1825';
    if (menuu) menuu.style.background = '#4D4366';
    for (i = 0; i < op.length; i++) op[i].style.color = 'white';
    for (i = 0; i < so.length; i++) so[i].style.backgroundColor = 'white';
    for (i = 0; i < item.length; i++) item[i].style.background = '#42445A';
  } else {
    document.body.style.background = 'linear-gradient(to bottom, #011D02 5%, #09A70D, #84BD85, #BDD8B1)';
    for (i = 0; i < op.length; i++) op[i].style.color = 'black';
    for (i = 0; i < th2.length; i++) th2[i].style.color = 'black';
    if (message) message.style.backgroundColor = 'green';
    if (user) user.style.backgroundColor = '#122C18';
    if (menuu) menuu.style.background = 'linear-gradient(to bottom right, green 20%, #9BE1C3, white)';
    for (i = 0; i < so.length; i++) so[i].style.backgroundColor = 'black';
    if (head) {
      head.style.border = '5px solid #071907';
      head.style.backgroundColor = '#071907';
    }
    if (toggle) {
      toggle.style.boxShadow = '1px 1px 3px black';
      toggle.textContent = 'Night ';
    }
    if (options) options.style.background = 'linear-gradient(to bottom right, #197A22 60%, #9BE1C3, white)';
    for (i = 0; i < item.length; i++) item[i].style.background = 'black';
  }
}

function theme() {
  isDark = !isDark;
  localStorage.setItem('isDark', isDark);
  applyTheme();
}

applyTheme();

// Install Button
var installBtn = document.createElement('button');
installBtn.innerText = '+ Install Task TickPad App';
installBtn.style.position = 'fixed';
installBtn.style.bottom = '20px';
installBtn.style.left = '50%';
installBtn.style.transform = 'translateX(-50%)';
installBtn.style.padding = '12px 24px';
installBtn.style.background = '#00ff00';
installBtn.style.color = '#000';
installBtn.style.fontWeight = 'bold';
installBtn.style.border = 'none';
installBtn.style.borderRadius = '25px';
installBtn.style.zIndex = '9999';
installBtn.style.display = 'none';
document.body.appendChild(installBtn);

var deferredPrompt;

window.addEventListener('beforeinstallprompt', function(e) {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.style.display = 'block';
});

installBtn.addEventListener('click', function() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(function(choiceResult) {
      console.log('User response to the install prompt: ' + choiceResult.outcome);
      deferredPrompt = null;
      installBtn.style.display = 'none';
    });
  }
});

window.addEventListener('appinstalled', function() {
  console.log('PWA was installed successfully!');
  installBtn.style.display = 'none';
});
