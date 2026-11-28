// Sends the signup form to the customer's API
const API_URL = "https://jsonplaceholder.typicode.com/post";

const form = document.querySelector("#signup-form");
const message = document.querySelector("#message");

form.addEventListener("submit", async (event) => {
   event.preventDefault();
  const data = {
    name: document.querySelector("#fullname").value,
    phone: document.querySelector("#phone").value,
    email: document.querySelector("#email").value,
    age: document.querySelector("#age").value,
  };

  if (Number(data.age) < 18) {
    message.textContent = "יש להיות מעל גיל 18";
    message.className = "error";
    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    message.textContent = "נשלח בהצלחה! מספר פנייה: " + result.id;
    message.className = "success";
  } catch (error) {
    message.textContent = "שגיאה בשליחה";
    message.className = "error";
  }
});
