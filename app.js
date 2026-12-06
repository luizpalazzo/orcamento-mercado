const steps = [
  {
    kicker: 'Passo 1',
    title: 'Entrar no mercado',
    description: 'O cliente abre o aplicativo e escolhe a loja — ou escaneia um código na entrada. A partir daí, os preços exibidos são os daquele mercado.'
  },
  {
    kicker: 'Passo 2',
    title: 'Escanear cada produto',
    description: 'Ao pegar um item na prateleira, o cliente aponta a câmera para o código de barras. Nome, foto e preço aparecem imediatamente.'
  },
  {
    kicker: 'Passo 3',
    title: 'Acompanhar o carrinho',
    description: 'Cada produto escaneado entra na lista. O total fica visível o tempo todo, ajudando o cliente a controlar o valor da compra.'
  },
  {
    kicker: 'Passo 4',
    title: 'Pagar pelo celular',
    description: 'No final, o cliente confere os itens e escolhe a forma de pagamento. A confirmação acontece com segurança, sem digitar dados no caixa.'
  },
  {
    kicker: 'Passo 5',
    title: 'Apresentar o comprovante e sair',
    description: 'Depois da confirmação, o aplicativo gera um comprovante digital. A equipe pode fazer uma conferência rápida antes da saída.'
  }
];

const stepButtons = Array.from(document.querySelectorAll('.step-button'));
const scenes = Array.from(document.querySelectorAll('.scene'));
const stepKicker = document.getElementById('step-kicker');
const stepTitle = document.getElementById('step-title');
const stepDescription = document.getElementById('step-description');
const progressBar = document.getElementById('demo-progress-bar');
let activeStep = 0;
let autoplayTimer = null;
let userInteracted = false;

function setStep(index) {
  activeStep = index;
  const step = steps[index];

  stepButtons.forEach((button, buttonIndex) => {
    const isActive = buttonIndex === index;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-selected', String(isActive));
  });

  scenes.forEach((scene, sceneIndex) => {
    scene.classList.toggle('active', sceneIndex === index);
  });

  stepKicker.textContent = step.kicker;
  stepTitle.textContent = step.title;
  stepDescription.textContent = step.description;
  progressBar.style.width = `${((index + 1) / steps.length) * 100}%`;
}

function startAutoplay() {
  if (userInteracted || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  stopAutoplay();
  autoplayTimer = window.setInterval(() => {
    setStep((activeStep + 1) % steps.length);
  }, 4200);
}

function stopAutoplay() {
  if (autoplayTimer) {
    window.clearInterval(autoplayTimer);
    autoplayTimer = null;
  }
}

stepButtons.forEach((button) => {
  button.addEventListener('click', () => {
    userInteracted = true;
    stopAutoplay();
    setStep(Number(button.dataset.step));
  });
});

const demoSection = document.getElementById('como-funciona');
if (demoSection) {
  const autoplayObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) startAutoplay();
      else stopAutoplay();
    });
  }, { threshold: 0.28 });
  autoplayObserver.observe(demoSection);
}

const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16, rootMargin: '0px 0px -30px 0px' });

revealElements.forEach((element) => revealObserver.observe(element));

const counters = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    const element = entry.target;
    const target = Number(element.dataset.count || 0);
    const duration = 1100;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(target * eased).toLocaleString('pt-BR');
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    counterObserver.unobserve(element);
  });
}, { threshold: 0.4 });

counters.forEach((counter) => counterObserver.observe(counter));

setStep(0);
