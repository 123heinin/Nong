export function setupButtonInteractions() {
    const btn1 = document.querySelector('.btn1');
    const btn2 = document.querySelector('.btn2');
    const btn3 = document.querySelector('.btn3');
    const btn4 = document.querySelector('.btn4');
    //默认btn1是active状态
    btn1.classList.add('active');

    btn1.addEventListener('click', () => {
    btn1.classList.add('active');
    btn2.classList.remove('active');
    btn3.classList.remove('active');
    btn4.classList.remove('active');
  });
  btn2.addEventListener('click', () => {
    btn2.classList.add('active');
    btn1.classList.remove('active');
    btn3.classList.remove('active');
    btn4.classList.remove('active');
  });
  
  btn3.addEventListener('click', () => {
    btn3.classList.add('active');
    btn1.classList.remove('active');
    btn2.classList.remove('active');
    btn4.classList.remove('active');
  });
  btn4.addEventListener('click', () => {
    btn4.classList.add('active');
    btn1.classList.remove('active');
    btn2.classList.remove('active');
    btn3.classList.remove('active');
  });
}