let btn = document.querySelector('.btn');
let arr = [];

btn.addEventListener('click', () => {
  let inp = document.querySelector('.inp');
  let inpvalue = inp.value.trim();
  let dady = document.querySelector('.dady');

  if (!inpvalue) {
    alert('Ma’lumot kiriting!');
    return;
  }

  arr.push(inpvalue);
  inp.value = ''; // inputni tozalaymiz

  dady.innerHTML = '';

  arr.forEach((e, ind) => {
    let ul = document.createElement('ul');
    ul.classList =
      'w-3/4 mx-auto mt-3 p-[20px] flex flex-col gap-5 rounded-lg bg-slate-900 text-white';
    ul.innerHTML = `
      <li class="jonka flex justify-between items-center">
        <span>${e}</span>
        <button class="btn2 rounded bg-orange-400 hover:bg-orange-600 transition text-white w-[120px] py-1">Delete</button>
      </li>
    `;
    dady.append(ul);
  });

  let deleteBtns = document.querySelectorAll('.btn2');
  deleteBtns.forEach((delBtn, index) => {
    delBtn.addEventListener('click', () => {
      arr.splice(index, 1);
      dady.innerHTML = '';
      arr.forEach((e, ind) => {
        let ul = document.createElement('ul');
        ul.classList =
          'w-3/4 mx-auto mt-3 p-[20px] flex flex-col gap-5 rounded-lg bg-slate-900 text-white';
        ul.innerHTML = `
          <li class="jonka flex justify-between items-center">
            <span>${e}</span>
            <button class="btn2 rounded bg-orange-400 hover:bg-orange-500 transition text-white w-[120px] py-1">Delete</button>
          </li>
        `;
        dady.append(ul);
      });
    });
  });
});
