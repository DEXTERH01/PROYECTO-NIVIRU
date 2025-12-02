const toggleBtn = document.getElementById('toggle-chat');
  const chatbot = document.getElementById('chatbot');
  const sendBtn = document.getElementById('send-btn');
  const userInput = document.getElementById('user-input');
  const chatMessages = document.getElementById('chat-messages');

  // Mostrar/Ocultar chatbot
  toggleBtn.addEventListener('click', () => {
    chatbot.style.display = chatbot.style.display === 'flex' ? 'none' : 'flex';
  });

  // Responder mensajes
  sendBtn.addEventListener('click', sendMessage);
  userInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') sendMessage();
  });

  function sendMessage() {
    const text = userInput.value.trim();
    if (text === '') return;

    // Mostrar mensaje del usuario
    const userMsg = document.createElement('div');
    userMsg.classList.add('user-message');
    userMsg.textContent = text;
    chatMessages.appendChild(userMsg);

    // Respuesta básica del bot
    const botMsg = document.createElement('div');
    botMsg.classList.add('bot-message');

    if (text.toLowerCase().includes('hola')) {
      botMsg.textContent = '¡Hola! ¿Buscas algún producto en especial?';
    } else if (text.toLowerCase().includes('producto')) {
      botMsg.textContent = 'Tenemos laptops, monitores y todo en uno.';
    } else if (text.toLowerCase().includes('gracias')) {
      botMsg.textContent = '¡De nada!';
    } else {
      botMsg.textContent = 'Lo siento, aún estoy aprendiendo';
    }

    chatMessages.appendChild(botMsg);
    userInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }