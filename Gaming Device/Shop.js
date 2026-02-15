// JavaScript Section
document.addEventListener('DOMContentLoaded', function() {
    // Navbar padding adjustment
    const navitems = document.getElementById('navitems');
    const showcase = document.querySelector('.showcase');
    showcase.style.paddingTop = `${navitems.offsetHeight + 60}px`; 

    // Theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        const theme = body.classList.contains('light-mode') ? 'light' : 'dark';
        localStorage.setItem('theme', theme);
        themeToggle.textContent = theme === 'light' ? '🌞' : '🌙';
    });

    if (localStorage.getItem('theme') === 'light') {
        body.classList.add('light-mode');
        themeToggle.textContent = '🌞';
    }

    // Scroll to top functionality
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    let prevScrollpos = window.pageYOffset;

    window.onscroll = function() {
        const currentScrollPos = window.pageYOffset;
        if (prevScrollpos > currentScrollPos) {
            document.getElementById("navitems").style.top = "0";
        } else {
            document.getElementById("navitems").style.top = "-80px";
        }
        prevScrollpos = currentScrollPos;

        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    };

    scrollToTopBtn.addEventListener('click', () => {
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
    });

    // Buy now buttons functionality
    const buyNowButtons = document.querySelectorAll('.buy-now-btn');
    buyNowButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert("Thanks for your purchase! This feature is not functional in the demo.");
        });
    });

    // Show more/less functionality
    const showMoreBtn = document.getElementById('show-more-btn');
    const showLessBtn = document.getElementById('show-less-btn');
    const hiddenProducts = document.querySelectorAll('.product.hidden');

    showMoreBtn.addEventListener('click', () => {
        hiddenProducts.forEach(product => {
            product.classList.remove('hidden');
        });
        showMoreBtn.classList.add('hidden');
        showLessBtn.classList.remove('hidden');
    });

    showLessBtn.addEventListener('click', () => {
        hiddenProducts.forEach(product => {
            product.classList.add('hidden');
        });
        showLessBtn.classList.add('hidden');
        showMoreBtn.classList.remove('hidden');
    });

    // Chatbot functionality
    const liveChatBtn = document.getElementById('live-chat');
    const chatbotContainer = document.getElementById('chatbot-container');
    const closeChatbotBtn = document.getElementById('close-chatbot');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const chatbotInput = document.getElementById('chatbot-input');
    const sendMessageBtn = document.getElementById('send-message');

    liveChatBtn.addEventListener('click', () => {
        chatbotContainer.style.display = 'flex';
    });

    closeChatbotBtn.addEventListener('click', () => {
        chatbotContainer.style.display = 'none';
    });

    function addMessage(message, isUser) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(isUser ? 'user-message' : 'bot-message');
        messageDiv.textContent = message;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    sendMessageBtn.addEventListener('click', () => {
        const userMessage = chatbotInput.value.trim();
        if (userMessage) {
            addMessage(userMessage, true);
            chatbotInput.value = '';

            setTimeout(() => {
                addMessage("I'm here to help! What else can I do for you?", false);
            }, 1000);
        }
    });

    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessageBtn.click();
        }
    });
});