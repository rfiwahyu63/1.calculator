const formEl = document.querySelector("form");
const inputEl = document.querySelector("input");
const buttonEl = document.querySelector("button");
const ulEl = document.querySelector("ul");

// ini untuk button submit

formEl.addEventListener("submit", function (event) {
  event.preventDefault();
  if (inputEl.value.trim() === "") {
    return;
  }
  const inputElValue = inputEl.value.trim();
  addToList(inputElValue);
});

// memasukan data ke dalam list
function addToList(inputElValue) {
  const liEl = document.createElement("li");
  liEl.textContent = inputElValue;
  inputEl.value = "";
  buttonEl.disabled = true;
  liEl.className =
    "flex justify-between items-center relative font-semibold italic border-b border-gray-300 pb-2";
  liEl.innerHTML += `
    <i class="fa-solid fa-square-check absolute right-10 text-gray-500 cursor-pointer hover:text-green-700"></i>
    <i class="fa-solid fa-trash absolute right-1 text-red-500 cursor-pointer hover:text-red-700"></i>
  `;
  const checkIcon = liEl.querySelector(".fa-square-check");
  checkIcon.addEventListener("click", function () {
    liEl.classList.toggle("line-through");
    liEl.classList.toggle("text-gray-500");
    checkIcon.classList.toggle("text-green-500");
  });
  const trashIcon = liEl.querySelector(".fa-trash");
  trashIcon.addEventListener("click", function () {
    liEl.remove();
  });
  ulEl.appendChild(liEl);
}

inputEl.addEventListener("input", function () {
  if (inputEl.value.trim() === "") {
    buttonEl.disabled = true;
  } else {
    buttonEl.disabled = false;
  }
});
