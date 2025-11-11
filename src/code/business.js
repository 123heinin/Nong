export function setupButtonInteractions() {
    const btn1 = document.querySelector('.btn1');
    const btn2 = document.querySelector('.btn2');

    btn1.addEventListener('click', () => {
    btn1.classList.add('active');
    btn2.classList.remove('active');
   
  });
  btn2.addEventListener('click', () => {
    btn2.classList.add('active');
    btn1.classList.remove('active');

  });
}