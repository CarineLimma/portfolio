
function configurarFormulario() {
  const form = document.querySelector("form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Mensagem enviada com sucesso!");
    this.reset();
  });
}


function configurarParticles() {
  if (!window.particlesJS) return;

  particlesJS("particles-js", {
    particles: {
      number: { value: 80, density: { enable: true, value_area: 800 } },
      color: { value: "#ae00ff" },
      shape: {
        type: "circle",
        stroke: { width: 0, color: "#000" },
        polygon: { nb_sides: 5 }
      },
      opacity: {
        value: 0.5,
        random: true,
        anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false }
      },
      size: {
        value: 3,
        random: true,
        anim: { enable: false, speed: 40, size_min: 0.1, sync: false }
      },
      line_linked: {
        enable: true,
        distance: 150,
        color: "#ae00ff",
        opacity: 0.4,
        width: 1
      },
      move: {
        enable: true,
        speed: 2,
        direction: "none",
        random: false,
        straight: false,
        out_mode: "out"
      }
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: { enable: true, mode: "repulse" },
        onclick: { enable: true, mode: "push" }
      },
      modes: {
        repulse: { distance: 100 },
        push: { particles_nb: 4 }
      }
    },
    retina_detect: true
  });
}


function animarNomeDigitado() {
  const typedName = "Carine";
  const nameElement = document.getElementById("typed-name");
  if (!nameElement) return;

  let index = 0;
  nameElement.textContent = ""; // Corrigido: limpa antes de digitar

  function digitar() {
    if (index < typedName.length) {
      nameElement.textContent += typedName.charAt(index);
      index++;
      setTimeout(digitar, 150);
    }
  }

  digitar();
}


window.addEventListener("load", function () {
  configurarFormulario();
  configurarParticles();
  animarNomeDigitado();
});
const projectButtons = document.querySelectorAll('.project-card a');
const modal = document.getElementById('project-modal');
const closeBtn = document.querySelector('.close');

const modalTitle = document.getElementById('modal-title');
const modalVideo = document.getElementById('modal-video');
const modalDescription = document.getElementById('modal-description');
const modalTech = document.getElementById('modal-tech');
const modalLink = document.getElementById('modal-link');

const projects = [
  {
    title: "Sistema Financeiro",
    video: "videos/financeiro.mp4",
    description: "Controle completo de receitas e despesas com dashboard interativo, relatórios e exportação em PDF/Excel.",
    tech: ["HTML", "CSS", "JavaScript", "Flask"],
    link: "https://financeiro-jo93.onrender.com/login"
  },
  {
    title: "Sistema de Agenda",
    video: "videos/agenda.mp4",
    description: "Sistema de agendamento de consultas com painel administrativo e notificações automáticas.",
    tech: ["HTML", "CSS", "JavaScript", "Python"],
    link: "https://agenda-5p0a.onrender.com/login"
  },
  {
    title: "Landing Page",
    video: "videos/landingpage.mp4",
    description: "Página responsiva para apresentação de serviços, com design moderno e adaptável para dispositivos móveis.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://carinelimma.github.io/landingpage/"
  },
  {
    title: "Power BI",
    video: "videos/powerbi.mp4",
    description: "Dashboard interativo com visualização de dados empresariais e indicadores chave.",
    tech: ["Power BI", "SQL"],
    link: "#"
  }
];

projectButtons.forEach((btn, index) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const project = projects[index];

    modalTitle.textContent = project.title;
    modalVideo.querySelector('source').src = project.video;
    modalVideo.load();
    modalDescription.textContent = project.description;
    modalTech.innerHTML = project.tech.map(t => `<li>${t}</li>`).join('');
    modalLink.href = project.link;
    modal.style.display = "block";
  });
});

closeBtn.addEventListener('click', () => {
  modal.style.display = "none";
  modalVideo.pause();
});

window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    modalVideo.pause();
  }
});




projectButtons.forEach((btn, index) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const project = projects[index];
    modalTitle.textContent = project.title;
    modalImg.src = project.img;
    modalDescription.textContent = project.description;
    modalTech.innerHTML = project.tech.map(t => `<li>${t}</li>`).join('');
    modalLink.href = project.link;
    modal.style.display = "block";
  });
});

closeBtn.addEventListener('click', () => {
  modal.style.display = "none";
});

window.addEventListener('click', (e) => {
  if (e.target == modal) {
    modal.style.display = "none";
  }
});

