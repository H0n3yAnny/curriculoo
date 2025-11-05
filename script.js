const clickSound = document.getElementById('clickSound');
const successSound = document.getElementById('successSound');
const synth = window.speechSynthesis;

document.getElementById('gerarBtn').addEventListener('click', () => {
  clickSound.play();

  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;
  const telefone = document.getElementById('telefone').value;
  const objetivo = document.getElementById('objetivo').value;
  const formacao = document.getElementById('formacao').value;
  const experiencias = document.getElementById('experiencias').value;
  const habilidades = document.getElementById('habilidades').value;

  if (!nome || !email) {
    Swal.fire('Atenção', 'Preencha pelo menos o nome e o email!', 'warning');
    synth.speak(new SpeechSynthesisUtterance("Por favor, preencha nome e email."));
    return;
  }

  const cvHTML = `
    <h2>${nome}</h2>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Telefone:</strong> ${telefone}</p>
    <h3>Objetivo</h3><p>${objetivo}</p>
    <h3>Formação</h3><p>${formacao}</p>
    <h3>Experiências</h3><p>${experiencias}</p>
    <h3>Habilidades</h3><p>${habilidades}</p>
  `;

  document.getElementById('cvPreview').innerHTML = cvHTML;
  document.getElementById('resultado').style.display = 'block';
  successSound.play();
  synth.speak(new SpeechSynthesisUtterance("Seu currículo foi gerado com sucesso!"));
});

document.getElementById('downloadBtn').addEventListener('click', () => {
  const element = document.getElementById('cvPreview');
  html2pdf().from(element).save("curriculo.pdf");
  synth.speak(new SpeechSynthesisUtterance("Baixando currículo em PDF."));
});

document.querySelectorAll('.quiz-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    clickSound.play();
    if (btn.dataset.correct) {
      successSound.play();
      Swal.fire('🎉 Acertou!', 'Você está preparado para brilhar!', 'success');
      synth.speak(new SpeechSynthesisUtterance("Parabéns! Resposta correta."));
    } else {
      Swal.fire('❌ Opa!', 'Tente novamente!', 'error');
      synth.speak(new SpeechSynthesisUtterance("Resposta incorreta. Tente de novo."));
    }
  });
});
