<script>
    const navbar = document.querySelector(".navbar");
    const backToTop = document.getElementById("backToTop");
    const sections = document.querySelectorAll("section");

    // Navbar muda ao rolar
    window.addEventListener"scroll", () 
        if (window.scrollY 50) {
            navbar.classList.add("scrolled")
        } else {
            navbar.classList.remove("scrolled")
        }

        // Botão voltar ao topo
        if (window.scrollY  300) {
            backToTop.style.display = "block"
        } else {
            backToTop.style.display = "none"
        
    };

    // Botão voltar ao topo ação
    backToTop.addEventListener("click", ()  {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    });

    // Animação ao aparecer na tela
    const observer = new IntersectionObserver(entries {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        })
    });

    sections.forEach(section {
        observer.observe(section)
    });
</script>