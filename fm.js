function handleChatInput(event) {
    if (event.key === 'Enter') {
        const inputField = document.getElementById('chatbot-input');
        const userMessage = inputField.value.trim();
        inputField.value = '';

        if (userMessage === '') return;

        addMessage('user', userMessage);

        setTimeout(() => {
            if (chatStep === 0) {
                userName = userMessage;
                // Step 0: Ask for Name (Completed)
                addMessage('bot', `Nice to meet you, ${userName}! Which course are you interested in? (e.g., Finance, HRM, etc.)`);
                chatStep = 1;
            } else if (chatStep === 1) {
                // Step 1: Ask for Course Interest (Completed)
                const courseInterest = userMessage;
                addMessage('bot', `Great choice! For ${courseInterest}, you can speak directly with our counselor, Mr. Sharma, at ${counselorNumber}. Thank you for chatting!`);
                chatStep = 2; // End conversation flow
            } else if (chatStep === 2) {
                // Step 2 (End): Optional message if user types again
                 addMessage('bot', `We have provided the contact number. Please call the counselor at ${counselorNumber} for further assistance.`);
            }
        }, 1000);
    }
}
const chatBtn = document.querySelector('.chatbot-toggle-btn');

// Glow on click
chatBtn.addEventListener('click', () => {
    chatBtn.classList.add('active-glow');
    setTimeout(() => chatBtn.classList.remove('active-glow'), 1500);
});

// Glow on scroll
window.addEventListener('scroll', () => {
    chatBtn.classList.add('active-glow');
    clearTimeout(chatBtn.glowTimeout);
    chatBtn.glowTimeout = setTimeout(() => {
        chatBtn.classList.remove('active-glow');
    }, 1500);
});

