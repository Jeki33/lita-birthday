const message = `Happy 18th Birthday, Lita!
Hari ini kamu resmi memasuki a new chapter in life, and I just want to say how proud I am of the person you’ve become.

Semoga semua harapan dan dreams kamu pelan-pelan jadi nyata, dan setiap langkahmu selalu dipenuhi kebahagiaan.

Thank you for being such a wonderful person, aku berharap usia 18 ini jadi the beginning of something amazing for you.

Enjoy your day, Lita. Wishing you all the best, always. 🎉✨`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
