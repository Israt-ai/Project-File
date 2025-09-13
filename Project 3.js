// Change message text
function changeMessage() {
  document.getElementById("message").innerText = "Hello! You clicked the button!";
}

// Change background color
function changeBg(color) {
  document.body.style.backgroundColor = color;
}

// Add random user to table
function addUser() {
  const names = ["Charlie", "David", "Eva", "Frank"];
  const randomName = names[Math.floor(Math.random() * names.length)];
  const randomAge = Math.floor(Math.random() * 30) + 18;
  const randomEmail = randomName.toLowerCase() + "@mail.com";

  const table = document.getElementById("userTable");
  const row = table.insertRow(-1);

  const cell1 = row.insertCell(0);
  const cell2 = row.insertCell(1);
  const cell3 = row.insertCell(2);

  cell1.innerText = randomName;
  cell2.innerText = randomAge;
  cell3.innerText = randomEmail;
}