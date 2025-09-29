// var dropBtn = document.getElementById("dropBtn");
// var myDropdown = document.getElementById("myDropdown");
// var cancleBtn = document.getElementById("cancleBtn");


// // Toggle dropdown open
// function dropdownFunction(){
//     myDropdown.classList.remove("hidden");
//     dropBtn.classList.add("hidden");
//     cancleBtn.classList.remove("hidden");
// };
// // Close dropdown
// function dropdownClose(){
//     myDropdown.classList.add("hidden");
//     dropBtn.classList.remove("hidden");
//     cancleBtn.classList.add("hidden");
// }
// // Event listeners
// dropBtn.addEventListener("click", dropdownFunction);
// cancleBtn.addEventListener("click", dropdownClose);

// // Close the dropdown if the user clicks outside of it
// window.addEventListener("click", function(event){
//     if (!event.target.closest(".dropDown")){
//         closeDropdown();
//     }
// });


// JavaScript - place at bottom of body OR inside DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  const dropBtn = document.getElementById('dropBtn');
  const myDropdown = document.getElementById('myDropdown');
  const cancelBtn = document.getElementById('cancleBtn'); // keeping your spelling
  const wrapper = document.querySelector('.dropDown');

  if (!dropBtn || !myDropdown || !cancelBtn || !wrapper) {
    console.warn('Dropdown script: missing element(s):', { dropBtn, myDropdown, cancelBtn, wrapper });
    return;
  }

  function openDropdown(e) {
    // stopPropagation so the document pointer handler doesn't try to immediately close it
    if (e && e.stopPropagation) e.stopPropagation();
    myDropdown.classList.remove('hidden');
    dropBtn.classList.add('hidden');
    cancelBtn.classList.remove('hidden');
  }

  function closeDropdown() {
    myDropdown.classList.add('hidden');
    dropBtn.classList.remove('hidden');
    cancelBtn.classList.add('hidden');
  }

  // open toggle
  dropBtn.addEventListener('click', openDropdown);

  // cancel button closes
  cancelBtn.addEventListener('click', (e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    closeDropdown();
  });

  // close when clicking/tapping a menu item
  myDropdown.querySelectorAll('a').forEach(a => a.addEventListener('click', () => closeDropdown()));

  // Close on anywhere outside .dropDown — use pointerdown so taps fire immediately on touch devices
  document.addEventListener('pointerdown', (e) => {
    // debug: uncomment next line to see events in console
    // console.log('pointerdown', e.target);
    // if dropdown already hidden do nothing
    if (myDropdown.classList.contains('hidden')) return;
    // if the pointer event is outside the wrapper, close it
    if (!e.target.closest('.dropDown')) {
      closeDropdown();
    }
  });

  // optional: also handle keyboard Escape to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDropdown();
  });
});
