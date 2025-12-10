const chatContainer = document.getElementById('chat-container');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// Function to add message to chat container
function addMessage(message, sender) {
  const msgDiv = document.createElement('div');
  msgDiv.classList.add('chat-message', sender);
  msgDiv.textContent = message;
  chatContainer.appendChild(msgDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Rule-based chatbot response logic using if-else
function getBotResponse(input) {
  const text = input.toLowerCase().trim();

  if (text === '' || text.length === 0) {
    return "Please say something so I can help you.";
  }
  if (text.includes('hello') || text.includes('hi')) {
    return "Hello! How can I help you today?";
  }
  if (text.includes('how are you')) {
    return "I'm just a bot, but I'm doing great! Thanks for asking.";
  }
  if (text.includes('your name')) {
    return "I'm a simple rule-based chatbot.";
  }
  if (text.includes('help')) {
    return "You can ask me basic questions like 'How are you?' or say 'hello'.";
  }
  if (text.includes('bye') || text.includes('goodbye')) {
    return "Goodbye! Have a nice day!";
  }
  return "Sorry, I didn't understand that. Can you please rephrase?";
}

// Send message handler
function sendMessage() {
  let input = userInput.value;
  if (input.trim() === '') return;
  addMessage(input, 'user');
  userInput.value = '';

  const botReply = getBotResponse(input);
  setTimeout(() => {
    addMessage(botReply, 'bot');
  }, 500);
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keyup', (event) => {
  if (event.key === 'Enter') {
    sendMessage();
  }
});

// Initial greeting message
addMessage("Hi! I'm a simple rule-based chatbot. Say hello!", 'bot');
