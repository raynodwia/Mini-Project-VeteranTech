/* ===== Feedback form (about.html) =====
   A website made only of HTML/CSS/JS cannot send e-mail by itself. Two options:
   1) Recommended: create a free form at https://formspree.io, paste its URL below.
      Messages then arrive in your inbox automatically, without leaving the page.
   2) Leave FORM_ENDPOINT empty: on submit, the visitor's e-mail app opens with the message
      already written and addressed to DEV_EMAIL. */
const DEV_EMAIL = "raynodwi@gmail.com";   // <- change to your real e-mail
const FORM_ENDPOINT = "https://formspree.io/f/xvkayejk";   // <- e.g. "https://formspree.io/f/xxxxxxxx"

const form = document.getElementById("feedbackForm");
const statusBox = document.getElementById("formStatus");
const typeSelect = document.getElementById("fbType");
const movieField = document.getElementById("movieField");
const movieInput = document.getElementById("fbMovie");
const messageInput = document.getElementById("fbMessage");
const counter = document.getElementById("fbCounter");
const submitBtn = document.getElementById("fbSubmit");

/* FUNCTION: show a Bootstrap alert under the form */
function showStatus(kind, text) {
  statusBox.className = "alert alert-" + kind + " mt-3";
  statusBox.textContent = text;
}

/* FUNCTION: collect the form values into one object */
function getFormData() {
  return {
    name: form.fbName.value.trim(),
    email: form.fbEmail.value.trim(),
    type: typeSelect.value,
    movie: movieInput.value.trim(),
    message: messageInput.value.trim()
  };
}

/* FUNCTION: fallback that opens the visitor's e-mail app */
function sendByMailto(data) {
  const subject = "[Romcom Corner] " + data.type + " from " + data.name;
  const body = "Name: " + data.name + "\nEmail: " + (data.email || "-") + "\nType: " + data.type +
    (data.movie ? "\nMovie: " + data.movie : "") + "\n\n" + data.message;
  window.location.href = "mailto:" + DEV_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}

/* FUNCTION: send to the Formspree endpoint */
async function sendByEndpoint(data) {
  const res = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Request failed");
}

/* EVENT: show the movie title field only when the visitor is recommending a film */
typeSelect.addEventListener("change", () => {
  const isMovie = typeSelect.value === "Movie recommendation";
  movieField.classList.toggle("d-none", !isMovie);
  movieInput.required = isMovie;
  if (!isMovie) movieInput.value = "";
});

/* EVENT: live character counter */
messageInput.addEventListener("input", () => {
  counter.textContent = messageInput.value.length + " / " + messageInput.maxLength;
});

/* EVENT: submit */
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  form.classList.add("was-validated");
  if (form.fbHoneypot.value) return;            // a bot filled the hidden field
  if (!form.checkValidity()) {
    showStatus("warning", "Please fill in the highlighted fields.");
    return;
  }
  const data = getFormData();

  if (!FORM_ENDPOINT) {                         // no service configured: open e-mail app
    sendByMailto(data);
    showStatus("info", "Your e-mail app should open with the message ready. Press send there to finish.");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  try {
    await sendByEndpoint(data);
    showStatus("success", "Thank you, " + data.name + "! Your message has been sent.");
    form.reset();
    form.classList.remove("was-validated");
    typeSelect.dispatchEvent(new Event("change"));
    messageInput.dispatchEvent(new Event("input"));
  } catch (err) {
    showStatus("danger", "Sorry, something went wrong. Please try again in a moment.");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send message";
  }
});
