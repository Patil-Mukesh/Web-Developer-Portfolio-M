
document.getElementById('year').textContent = new Date().getFullYear();

    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    hamburger.addEventListener('click', () => { nav.classList.toggle('active'); });

    function handleSubmit(e) {
      e.preventDefault();
      alert('Message sent successfully! (Demo)');
      e.target.reset();
    }

    // Typing effect
    const words = ["Web Developer","Freelancer"];
    let i = 0, j = 0, currentWord = '', isDeleting = false;
    const typingElement = document.getElementById('typing');

    function type() {
      if(i >= words.length) i = 0;
      const fullWord = words[i];
      if(!isDeleting) {
        currentWord = fullWord.slice(0, j+1);
        j++;
        typingElement.textContent = currentWord;
        if(j === fullWord.length) { isDeleting = true; setTimeout(type, 1000); return; }
      } else {
        currentWord = fullWord.slice(0, j-1);
        j--;
        // This ensures that the `typingElement` is never completely empty, preserving the height of the line and preventing the content below from shifting up.
        typingElement.textContent = currentWord || "\u00A0"; 
        // typingElement.textContent = currentWord;
        if(j === 0) { isDeleting = false; i++; setTimeout(type, 500); return; }
      }
      setTimeout(type, isDeleting ? 100 : 200);
    }
    
        // Start typing and hide overlay after 3 seconds
    window.onload = () => {
      type();
      setTimeout(() => {
        document.getElementById('introOverlay').style.display = 'none';
      }, 3000);
    };
