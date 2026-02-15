// JavaScript Section
document.addEventListener('DOMContentLoaded', function() {
    // Theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        const theme = body.classList.contains('light-mode') ? 'light' : 'dark';
        localStorage.setItem('theme', theme);
        themeToggle.textContent = theme === 'light' ? '🌞' : '🌙';
    });

    // Load saved theme
    if (localStorage.getItem('theme') === 'light') {
        body.classList.add('light-mode');
        themeToggle.textContent = '🌞';
    }

    // Scroll to top functionality
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    let prevScrollpos = window.pageYOffset;

    window.onscroll = function() {
        const currentScrollPos = window.pageYOffset;
        
        // Hide/show navbar on scroll
        if (prevScrollpos > currentScrollPos) {
            document.getElementById("navitems").style.top = "0";
        } else {
            document.getElementById("navitems").style.top = "-80px";
        }
        prevScrollpos = currentScrollPos;

        // Show/hide scroll to top button
        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    };

    // Scroll to top button click handler
    scrollToTopBtn.addEventListener('click', () => {
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
    });

    // Review form submission handler
    document.getElementById('reviewForm').addEventListener('submit', function(event) {
        const textarea = document.querySelector('#reviewForm textarea');
        const isLoggedIn = false; // This would normally check if user is logged in

        if (!isLoggedIn) {
            event.preventDefault();
            alert('Please log in to submit a review.');
            window.location.href = 'login.html';
        } else if (textarea.value.trim() === '') {
            event.preventDefault();
            alert('Please write a review before submitting.');
        } else {
            alert('Thank you for your review!');
        }
    });

    // Chatbot functionality
    const liveChatBtn = document.getElementById('live-chat');
    const chatbotContainer = document.getElementById('chatbot-container');
    const closeChatbotBtn = document.getElementById('close-chatbot');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const chatbotInput = document.getElementById('chatbot-input');
    const sendMessageBtn = document.getElementById('send-message');

    // Open chatbot
    liveChatBtn.addEventListener('click', () => {
        chatbotContainer.style.display = 'flex';
    });

    // Close chatbot
    closeChatbotBtn.addEventListener('click', () => {
        chatbotContainer.style.display = 'none';
    });

    // Add message to chatbot
    function addMessage(message, isUser) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(isUser ? 'user-message' : 'bot-message');
        messageDiv.textContent = message;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    // Send message handler
    sendMessageBtn.addEventListener('click', () => {
        const userMessage = chatbotInput.value.trim();
        if (userMessage) {
            addMessage(userMessage, true);
            chatbotInput.value = '';

            // Simulate bot response
            setTimeout(() => {
                addMessage("I'm here to help! What else can I do for you?", false);
            }, 1000);
        }
    });

    // Send message on Enter key
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessageBtn.click();
        }
    });
});