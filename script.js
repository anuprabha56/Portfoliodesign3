// ================= ENHANCED CHATBOT =================
const chatbot = document.getElementById("chatbot");
const toggleBtn = document.getElementById("chatbot-toggle");
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBody = document.getElementById("chatbot-body");

// Conversation state and memory
const conversationState = {
  userName: null,
  lastTopic: null,
  conversationDepth: 0,
  mood: "neutral"
};

// Conversation memory
let conversationMemory = [];

// Open / Close chatbot
toggleBtn.addEventListener("click", () => {
  chatbot.style.display = chatbot.style.display === "flex" ? "none" : "flex";
  if (chatbot.style.display === "flex") {
    userInput.focus();
  }
});

// ================= ENHANCED RESPONSE SYSTEM =================
function getDeepResponse(message) {
  const msg = message.toLowerCase().trim();
  const now = new Date();
  const time = now.getHours();
  const greeting = time < 12 ? "Good morning" : time < 18 ? "Good afternoon" : "Good evening";

  // Check for introduction/name
  if (msg.includes("my name is") || msg.includes("i am") || msg.includes("i'm")) {
    const nameMatch = msg.match(/(?:my name is|i am|i'm) (\w+)/i);
    if (nameMatch && nameMatch[1]) {
      conversationState.userName = nameMatch[1];
      return `Nice to meet you, ${conversationState.userName}! I'm your portfolio assistant. What would you like to know about me? You can ask about my skills, projects, or experience.`;
    }
  }

  // Personalized greeting if we know the name
  if ((msg.includes("hi") || msg.includes("hello") || msg.includes("hey")) && conversationState.userName) {
    conversationState.conversationDepth++;
    return `${greeting} ${conversationState.userName}! 👋 I'm glad you're here. What aspect of my work interests you today? We could discuss technology, projects, or career journey.`;
  }

  if (msg.includes("hi") || msg.includes("hello") || msg.includes("hey")) {
    return `${greeting}! 👋 I'm your interactive portfolio assistant. Before we dive in, may I know your name? Or you can jump right in and ask about my skills, projects, or experience!`;
  }
  if (msg.includes("how are you") || msg.includes("how's it going")) {
    conversationState.conversationDepth++;
    return `I'm just a program, but I'm here to help you explore my portfolio! How can I assist you today? Are you interested in my skills, projects, or experience?`;
  } 
  if (msg.includes("what's your name") || msg.includes("who are you")) {
    return `I'm your interactive portfolio assistant, designed to help you learn more about my skills, projects, and experiences. How can I assist you today?`;
  } 
  if (msg.includes("what time is it") || msg.includes("current time")) {
    return `It's currently ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}. How can I assist you with my portfolio today?`;
  } 
  if (msg.includes("date") || msg.includes("today's date")) {
    return `Today's date is ${now.toLocaleDateString()}. What would you like to know about my skills or projects?`;
  } 
  if (msg.includes("joke") || msg.includes("funny")) {
    const jokes = [
      "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
      "Why do Java developers wear glasses? Because they don't see sharp! 🤓"
    ];  

    return jokes[Math.floor(Math.random() * jokes.length)];
    }   
    if (msg.includes("weather")) {
    return `I don't have real-time weather data, but you can check your local weather app or website for the latest updates! Meanwhile, how about we discuss my skills or projects?`;
  } 
  if (msg.includes("help") || msg.includes("assist")) {
    return `I'm here to help you explore my portfolio! You can ask me about my skills, projects, experience, or any specific technologies I'm proficient in. What would you like to know more about?`;
  } 


  // Skills - Deep version
  if (msg.includes("skill") || msg.includes("what can you do") || msg.includes("technolog")) {
    conversationState.lastTopic = "skills";
    conversationState.conversationDepth++;
    
    const followUps = [
      "I'd love to discuss any of these technologies in more depth. Which one interests you most?",
      "Each of these skills represents a different aspect of my approach to problem-solving. Would you like me to elaborate on any specific area?",
      "These skills form the foundation of my technical capabilities. What aspect would you like to explore further?"
    ];
    
    const baseResponse = `I have a diverse skill set that spans multiple domains:\n\n` +
      `💻 Frontend: HTML5, CSS3, JavaScript (ES6+), React, responsive design\n` +
      `⚙️ Backend: Python (Django, Flask), Java, Node.js, REST APIs\n` +
      `📊 Data & AI: Machine Learning, Data Analytics, Python (scikit-learn, pandas)\n` +
      `🎨 Design: UI/UX principles, Figma, Adobe Creative Suite\n\n` +
      `${followUps[conversationState.conversationDepth % followUps.length]}`;
    
    return baseResponse;
  }

  // Projects - Deep version
  if (msg.includes("project") || msg.includes("work") || msg.includes("portfolio")) {
    conversationState.lastTopic = "projects";
    conversationState.conversationDepth++;
    
    const projects = [
      {
        name: "Boutique Website",
        desc: "A fully responsive e-commerce platform with cart functionality and payment integration",
        tech: "React, Node.js, MongoDB",
        challenge: "Optimizing load times for product images"
      },
      {
        name: "Credit Card Fraud Detection",
        desc: "Machine learning system that identifies fraudulent transactions with 98.7% accuracy",
        tech: "Python, scikit-learn, TensorFlow",
        challenge: "Handling imbalanced dataset and minimizing false positives"
      },
      {
        name: "Event Organizer Platform",
        desc: "Full-stack application for event management with real-time notifications",
        tech: "Django, PostgreSQL, WebSockets",
        challenge: "Implementing concurrent booking system"
      }
    ];
    
    const randomProject = projects[Math.floor(Math.random() * projects.length)];
    
    return `I've worked on several meaningful projects. One that stands out is the **${randomProject.name}**.\n\n` +
      `📋 Description: ${randomProject.desc}\n` +
      `⚡ Technologies: ${randomProject.tech}\n` +
      `🎯 Key Challenge: ${randomProject.challenge}\n\n` +
      `Would you like to know more about this project, or hear about another one?`;
  }

  // Experience - Deep version
  if (msg.includes("experience") || msg.includes("intern") || msg.includes("career")) {
    conversationState.lastTopic = "experience";
    conversationState.conversationDepth++;
    
    const experiences = [
      "During my Full Stack Development internship, I learned the importance of writing maintainable code and effective team collaboration.",
      "My Web Development experience taught me how to balance technical requirements with user experience considerations.",
      "Working on Machine Learning projects showed me how data can tell compelling stories and drive decision-making."
    ];
    
    return `My professional journey has been about connecting different domains:\n\n` +
      `🔄 Full Stack Development: Building end-to-end solutions\n` +
      `🌐 Web Development: Creating intuitive user interfaces\n` +
      `🤖 Machine Learning: Extracting insights from complex data\n` +
      `📈 Data Analytics: Turning numbers into actionable strategies\n\n` +
      `${experiences[conversationState.conversationDepth % experiences.length]}\n\n` +
      `What aspect of my experience resonates with you?`;
  }

  // Contact - Deep version
  if (msg.includes("contact") || msg.includes("email") || msg.includes("reach")) {
    conversationState.lastTopic = "contact";
    
    return `I'd love to connect! 📧\n\n` +
      `Email: Anu's Design\n` +
      `Preferred Topics: Technical collaborations, innovative projects, tech discussions\n` +
      `Response Time: Usually within 24 hours\n\n` +
      `Is there a specific topic you'd like to discuss when we connect?`;
  }

  // Follow-up questions based on last topic
  if (msg.includes("why") || msg.includes("how") || msg.includes("tell me more")) {
    if (conversationState.lastTopic === "skills") {
      const deepSkills = [
        "I believe technology should serve human needs. That's why I focus on creating solutions that are not just functional, but intuitive and meaningful.",
        "My approach combines technical rigor with creative problem-solving. Each technology in my toolkit serves a specific purpose in crafting complete solutions.",
        "Learning different technologies has taught me that the best solutions often come from connecting disparate ideas and approaches."
      ];
      return deepSkills[Math.floor(Math.random() * deepSkills.length)];
    }
    
    if (conversationState.lastTopic === "projects") {
      return "Every project teaches something valuable. The Boutique Website taught me about user psychology in e-commerce. The Fraud Detection system showed me how AI can protect people. The Event Organizer reminded me that technology should bring people together. Which aspect of project development interests you most?";
    }
  }

  // Personal/philosophical questions
  if (msg.includes("philosophy") || msg.includes("approach") || msg.includes("believe")) {
    conversationState.conversationDepth++;
    return "I believe technology should be human-centered. My approach combines analytical thinking with creative problem-solving. I'm passionate about building solutions that are not just efficient, but also meaningful and accessible. What's your perspective on technology's role in our lives?";
  }

  if (msg.includes("hobby") || msg.includes("interest") || msg.includes("passion")) {
    return "Beyond coding, I'm passionate about photography (which teaches me about composition and perspective), hiking (great for problem-solving during long walks), and reading sci-fi (it expands my imagination). These interests inform my creative approach to technology. What are you passionate about outside of work?";
  }

  if (msg.includes("future") || msg.includes("goal") || msg.includes("aspiration")) {
    return "I aspire to work on technology that bridges gaps—making complex systems accessible, helping businesses make data-driven decisions, and creating tools that empower people. I'm particularly interested in how AI can augment human creativity rather than replace it. Where do you see technology heading in the next few years?";
  }

  if (msg.includes("thank") || msg.includes("thanks")) {
    return conversationState.userName ? 
      `You're very welcome, ${conversationState.userName}! I've enjoyed our conversation. Is there anything else you'd like to explore about my work or background?` :
      `You're welcome! 😊 I'm here to help you get to know my professional journey better. What else would you like to discuss?`;
  }

  if (msg.includes("bye") || msg.includes("goodbye")) {
    return conversationState.userName ?
      `Goodbye, ${conversationState.userName}! It was great chatting with you. Feel free to return anytime you have more questions. Stay curious! ✨` :
      `Goodbye! Thanks for stopping by. Don't hesitate to return if you have more questions. Have a wonderful day! 🌟`;
  }

  // Default response with context awareness
  const defaultResponses = [
    `That's interesting! Based on our conversation, you might be curious about my ${conversationState.lastTopic || "skills or projects"}. Could you tell me more about what you're looking for?`,
    `I appreciate your message! To make our conversation more meaningful, could you tell me what aspect of my work you're most curious about?`,
    `I'd love to help you with that! Could you elaborate a bit more? Or perhaps you'd like to know about my ${conversationState.lastTopic || "technical background or projects"}?`,
    `Thank you for sharing! To better assist you, are you interested in technical details, project stories, or career insights?`,
    `I'm here to have a genuine conversation about my work and experiences. What specifically would you like to dive deeper into?`
  ];

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// ================= SEND MESSAGE =================
function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  // Store in memory
  conversationMemory.push({
    user: message,
    timestamp: new Date().toISOString(),
    context: { ...conversationState }
  });

  // User message
  const userMsg = document.createElement("div");
  userMsg.className = "user-msg";
  userMsg.textContent = message;
  chatBody.appendChild(userMsg);

  // Clear input
  userInput.value = "";

  // Bot is typing indicator
  const typingIndicator = document.createElement("div");
  typingIndicator.className = "bot-msg typing";
  typingIndicator.innerHTML = `<div class="typing-dots"><span></span><span></span><span></span></div>`;
  chatBody.appendChild(typingIndicator);
  chatBody.scrollTop = chatBody.scrollHeight;

  // Get response
  setTimeout(() => {
    chatBody.removeChild(typingIndicator);
    
    const botMsg = document.createElement("div");
    botMsg.className = "bot-msg";
    
    const response = getDeepResponse(message);
    botMsg.textContent = response;
    
    chatBody.appendChild(botMsg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 800 + Math.random() * 700); // Random delay for natural feel
}

// ================= EVENTS =================
sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// Focus input when chatbot opens
toggleBtn.addEventListener("click", () => {
  setTimeout(() => userInput.focus(), 100);
});

// ================= INITIAL GREETING =================
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    if (chatBody.children.length === 0) {
      const welcomeMsg = document.createElement("div");
      welcomeMsg.className = "bot-msg";
      const now = new Date();
      const hour = now.getHours();
      const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
      welcomeMsg.textContent = `${greeting}! I'm your interactive portfolio assistant. I'm here to have meaningful conversations about my skills, projects, and experiences. What would you like to explore first?`;
      chatBody.appendChild(welcomeMsg);
    }
  }, 1000);
});

// ================= PAGE LOAD FIX =================
window.onbeforeunload = () => {
  window.scrollTo(0, 0);
};