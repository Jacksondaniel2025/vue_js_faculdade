<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const senha = ref('')
const erro = ref('')

function entrar() {
  erro.value = ''

  if (email.value.trim() !== 'admin@teste.com' || senha.value !== '123456') {
    erro.value = 'E-mail ou senha incorretos.'
    return
  }

  sessionStorage.setItem('usuarioLogado', JSON.stringify({
    nome: 'Administrador',
    email: email.value.trim()
  }))
  router.replace('/catalogo')
}
</script>

<template>
  <main class="login-page">
    <form class="login-card" @submit.prevent="entrar">
      <p class="login-brand">casa <span>&amp;</span> trama</p>
      <h1>Entrar no catálogo</h1>
      <p class="login-description">Acesse para ver os produtos.</p>

      <label for="email">E-mail</label>
      <input id="email" v-model="email" type="email" autocomplete="username" required>

      <label for="senha">Senha</label>
      <input id="senha" v-model="senha" type="password" autocomplete="current-password" required>

      <p v-if="erro" class="login-error" role="alert">{{ erro }}</p>
      <button type="submit">Entrar</button>
    </form>
  </main>
</template>
