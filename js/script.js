/*
====================================================
PORTFÓLIO - JAVASCRIPT PRINCIPAL
Autor: Luana Carla de Almeida Santana

Este arquivo implementa:
- Validação do formulário
- Simulação de envio
- Mensagens de feedback
- Menu responsivo
- Tema claro/escuro
====================================================
*/

document.addEventListener("DOMContentLoaded", function () {

  /*
  ====================================================
  1. VALIDAÇÃO DO FORMULÁRIO
  ====================================================
  */

  // Seleciona os elementos do formulário
  const form = document.getElementById("contact-form");

  const nome = document.getElementById("nome");
  const email = document.getElementById("email");
  const mensagem = document.getElementById("mensagem");

  // Mensagens de erro
  const nomeError = document.getElementById("nome-error");
  const emailError = document.getElementById("email-error");
  const mensagemError = document.getElementById("mensagem-error");

  // Área de mensagem final
  const formStatus = document.getElementById("form-status");

  // Expressão para validar e-mail
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Evento de envio do formulário
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // impede envio real

    // Limpa mensagens anteriores
    nomeError.textContent = "";
    emailError.textContent = "";
    mensagemError.textContent = "";
    formStatus.textContent = "";

    let valido = true;

    // Validação do nome
    if (nome.value.trim() === "") {
      nomeError.textContent = "Por favor, informe seu nome.";
      valido = false;
    }

    // Validação do e-mail
    if (email.value.trim() === "") {
      emailError.textContent = "Por favor, informe seu e-mail.";
      valido = false;
    } else if (!emailRegex.test(email.value)) {
      emailError.textContent = "Informe um e-mail válido.";
      valido = false;
    }

    // Validação da mensagem
    if (mensagem.value.trim() === "") {
      mensagemError.textContent = "Digite uma mensagem.";
      valido = false;
    }

    // Se estiver tudo válido
    if (valido) {
      // Mensagem visual
      formStatus.textContent = "Mensagem enviada com sucesso!";
      formStatus.style.color = "green";

      // Alerta (exigido pela atividade como opção)
      alert("Mensagem enviada com sucesso!");

      // Limpa o formulário
      form.reset();
    } else {
      // Mensagem de erro geral
      formStatus.textContent = "Corrija os erros antes de enviar.";
      formStatus.style.color = "red";
    }
  });

  /*
  ====================================================
  2. MENU RESPONSIVO (MOBILE)
  ====================================================
  */

  const menuToggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");

  menuToggle.addEventListener("click", function () {
    menu.classList.toggle("active");
  });

  /*
  ====================================================
  3. TEMA CLARO / ESCURO
  ====================================================
  */

  const themeToggle = document.getElementById("theme-toggle");

  // Verifica se já existe tema salvo
  const temaSalvo = localStorage.getItem("tema");

  if (temaSalvo === "dark") {
    document.body.classList.add("dark");
  }

  // Alternar tema
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    // Salva no navegador
    if (document.body.classList.contains("dark")) {
      localStorage.setItem("tema", "dark");
    } else {
      localStorage.setItem("tema", "light");
    }
  });

  /*
  ====================================================
  4. SCROLL SUAVE (EXTRA PROFISSIONAL)
  ====================================================
  */

  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const destino = document.querySelector(this.getAttribute("href"));

      if (destino) {
        destino.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

});