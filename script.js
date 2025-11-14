// Counter animation for stats
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Initialize counters on page load
window.addEventListener('load', () => {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => animateCounter(counter));
});

// Phone number validation
document.getElementById('phone')?.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    e.target.value = value;
});

// Amount validation
document.getElementById('amount')?.addEventListener('input', function(e) {
    if (e.target.value < 0) {
        e.target.value = 0;
    }
});

async function initiateSTK() {
    const phone = document.getElementById("phone").value;
    const amount = document.getElementById("amount").value;
    const msg = document.getElementById("msg");
    const payBtn = document.getElementById("payBtn");
    const btnText = payBtn.querySelector('.btn-text');
    const btnLoader = payBtn.querySelector('.btn-loader');
    
    // Clear previous messages
    msg.innerHTML = "";
    msg.style.background = "transparent";
    
    // Validation
    if (!phone || !amount) {
        msg.innerHTML = "⚠️ Please fill all fields";
        msg.style.color = "#ff6b6b";
        msg.style.background = "rgba(255, 107, 107, 0.1)";
        return;
    }
    
    if (phone.length < 12) {
        msg.innerHTML = "⚠️ Invalid phone number format";
        msg.style.color = "#ff6b6b";
        msg.style.background = "rgba(255, 107, 107, 0.1)";
        return;
    }
    
    if (amount < 1) {
        msg.innerHTML = "⚠️ Amount must be greater than 0";
        msg.style.color = "#ff6b6b";
        msg.style.background = "rgba(255, 107, 107, 0.1)";
        return;
    }
    
    // Show loading state
    payBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';
    
    try {
        const response = await fetch("https://YOUR-BACKEND-URL/stkpush", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ phone, amount })
        });
        
        const data = await response.json();
        
        if (data.success) {
            msg.innerHTML = "✅ Thank you for your donation! Check your phone to complete.";
            msg.style.color = "#00ff9d";
            msg.style.background = "rgba(0, 255, 157, 0.1)";
            
            // Clear form
            document.getElementById("phone").value = "";
            document.getElementById("amount").value = "";
        } else {
            msg.innerHTML = "❌ Error: " + data.message;
            msg.style.color = "#ff6b6b";
            msg.style.background = "rgba(255, 107, 107, 0.1)";
        }
    } catch (err) {
        msg.innerHTML = "❌ Request failed. Please check your connection.";
        msg.style.color = "#ff6b6b";
        msg.style.background = "rgba(255, 107, 107, 0.1)";
    } finally {
        // Reset button state
        payBtn.disabled = false;
        btnText.style.display = 'inline-block';
        btnLoader.style.display = 'none';
    }
}
