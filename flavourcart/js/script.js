// Cart functionality
let cartCount = 2;

function updateCartBadge() {
    const badges = document.querySelectorAll('.cart-count');
    badges.forEach(badge => {
        badge.textContent = cartCount;
    });
}

function addToCart(btn) {
    cartCount++;
    updateCartBadge();
    
    // Animate button
    const originalText = btn.textContent;
    btn.textContent = 'Added!';
    btn.style.backgroundColor = 'var(--secondary)';
    btn.style.color = 'white';
    btn.style.borderColor = 'var(--secondary)';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = '';
        btn.style.color = '';
        btn.style.borderColor = '';
    }, 2000);
}

// Wishlist functionality
document.addEventListener('DOMContentLoaded', () => {
    const wishlistBtns = document.querySelectorAll('.recipe-wishlist');
    
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            btn.classList.toggle('active');
            const icon = btn.querySelector('i');
            if(btn.classList.contains('active')) {
                icon.classList.remove('fa-regular');
                icon.classList.add('fa-solid');
            } else {
                icon.classList.remove('fa-solid');
                icon.classList.add('fa-regular');
            }
        });
    });
});

// AI Chatbot Functionality
document.addEventListener('DOMContentLoaded', () => {
    // Inject Chatbot HTML
    const chatbotHTML = `
        <div class="chat-widget">
            <div class="chat-window" id="chatWindow">
                <div class="chat-header">
                    <div class="chat-header-info">
                        <i class="fa-solid fa-robot"></i>
                        <div>
                            <div style="font-weight: 600;">Chef AI</div>
                            <div style="font-size: 0.75rem; opacity: 0.8;">Online</div>
                        </div>
                    </div>
                    <button class="chat-close" id="chatCloseBtn"><i class="fa-solid fa-xmark"></i></button>
                </div>
                <div class="chat-body" id="chatBody">
                    <div class="chat-msg bot">
                        Hello! I'm Chef AI. How can I help you with recipes, ingredients, or cooking tips today? 🍳
                    </div>
                </div>
                <div class="chat-input-area">
                    <input type="text" id="chatInput" placeholder="Type your message..." autocomplete="off">
                    <button id="chatSendBtn"><i class="fa-solid fa-paper-plane"></i></button>
                </div>
            </div>
            <button class="chat-toggle" id="chatToggleBtn">
                <i class="fa-solid fa-comment-dots"></i>
            </button>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', chatbotHTML);

    const chatToggleBtn = document.getElementById('chatToggleBtn');
    const chatCloseBtn = document.getElementById('chatCloseBtn');
    const chatWindow = document.getElementById('chatWindow');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const chatBody = document.getElementById('chatBody');

    // Toggle logic
    chatToggleBtn.addEventListener('click', () => {
        chatWindow.classList.toggle('active');
        if(chatWindow.classList.contains('active')) {
            chatInput.focus();
        }
    });

    chatCloseBtn.addEventListener('click', () => {
        chatWindow.classList.remove('active');
    });

    // Chat logic
    const appendMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-msg', sender);
        msgDiv.textContent = text;
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    };

    const handleSend = () => {
        const text = chatInput.value.trim();
        if (!text) return;

        // User message
        appendMessage(text, 'user');
        chatInput.value = '';

        // Simulate AI thinking
        const typingMsg = document.createElement('div');
        typingMsg.classList.add('chat-msg', 'bot');
        typingMsg.innerHTML = '<i class="fa-solid fa-ellipsis"></i>';
        typingMsg.id = 'typingIndicator';
        chatBody.appendChild(typingMsg);
        chatBody.scrollTop = chatBody.scrollHeight;

        setTimeout(() => {
            document.getElementById('typingIndicator').remove();
            
            // Simple mock responses
            let response = "That sounds delicious! If you need a specific recipe for it, check out our premium selection.";
            const lowerText = text.toLowerCase();
            
            if(lowerText.includes('hello') || lowerText.includes('hi')) {
                response = "Hi there! Looking for something specific to cook today?";
            } else if(lowerText.includes('pasta') || lowerText.includes('carbonara')) {
                response = "Ah, Carbonara! Remember, authentic Italian carbonara never uses cream—just eggs, pecorino cheese, pancetta, and black pepper.";
            } else if(lowerText.includes('vegan') || lowerText.includes('vegetarian')) {
                response = "We have a great selection of vegetarian recipes. Try searching for 'Avocado Toast' or checking the Vegetarian category on the home page!";
            } else if(lowerText.includes('price') || lowerText.includes('cost')) {
                response = "Our premium recipes generally range from $2.99 to $5.99. You keep them forever once purchased!";
            } else if(lowerText.includes('cart') || lowerText.includes('buy')) {
                response = "You can add any recipe to your cart from the recipe card or the detailed recipe page. Head to the Cart icon top right to checkout!";
            }

            appendMessage(response, 'bot');
        }, 1000);
    };

    chatSendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') handleSend();
    });
});
