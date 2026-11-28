const inquiry = document.querySelector('#inquiry');
const title = document.querySelector('#inquiry-title');
const description = document.querySelector('#inquiry-description');
const choices = document.querySelector('#dialog-choices');
const review = document.querySelector('#dialog-review');
const selectedDessert = document.querySelector('#selected-dessert');
const message = document.querySelector('#message');
const feedback = document.querySelector('#copy-feedback');

let opener;

function showChoices() {
  title.textContent = 'Ask the bakery';
  description.textContent = 'Choose a dessert to prepare a message, or ask what’s available.';
  review.hidden = true;
  choices.hidden = false;
}

function showMessage(dessert) {
  title.textContent = 'Ready to ask?';
  description.textContent = 'Use this suggested message when you contact the bakery.';
  selectedDessert.textContent = dessert || 'Availability inquiry';
  message.textContent = dessert
    ? `Hi Yzobel! Is ${dessert} available for pickup? I’d like to ask about price and pickup details.`
    : 'Hi Yzobel! What desserts are available for pickup? I’d like to ask about prices and pickup details.';
  feedback.textContent = '';
  choices.hidden = true;
  review.hidden = false;
}

for (const link of document.querySelectorAll('[data-inquiry]')) {
  link.addEventListener('click', (event) => {
    if (!inquiry.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    opener = link;
    const dessert = link.dataset.inquiry;
    if (dessert) showMessage(dessert);
    else showChoices();

    inquiry.showModal();
    title.focus();
  });
}

for (const button of choices.querySelectorAll('[data-choice]')) {
  button.addEventListener('click', () => {
    showMessage(button.dataset.choice);
    title.focus();
  });
}

document.querySelector('#back-to-choices').addEventListener('click', () => {
  showChoices();
  title.focus();
});

document.querySelector('#close-inquiry').addEventListener('click', () => inquiry.close());
inquiry.addEventListener('close', () => opener?.focus());

document.querySelector('#copy-message').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message.textContent);
    feedback.textContent = 'Message copied. Open Messenger to paste it.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(message);
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent = 'Message selected. Use your device’s Copy command.';
  }
});
