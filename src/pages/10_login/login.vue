<template>
  <div class="login-page">
    <!-- 背景装饰 -->
    <div class="decoration-container">
      <div
        class="heart"
        style="top: 10%; left: 10%"
      >
        ❤
      </div>
      <div
        class="heart"
        style="top: 20%; right: 15%; animation-delay: -2s"
      >
        ❤
      </div>
      <div
        class="flower"
        style="top: 60%; left: 5%; animation-delay: -5s"
      >
        ✿
      </div>
      <div
        class="flower"
        style="bottom: 15%; right: 10%"
      >
        ✿
      </div>
      <div
        class="cloud"
        style="top: 5%; left: -10%"
      >
        ☁
      </div>
      <div
        class="cloud"
        style="top: 40%; right: -5%; animation-delay: -15s"
      >
        ☁
      </div>
    </div>

    <div class="container">
      <!-- 左侧：四个樱花守护精灵 -->
      <div class="guards-panel">
        <div
          v-for="n in 4"
          :key="n"
          :class="['guard', `guard-${n}`]"
        >
          <div
            class="guard-avatar"
            :ref="(el) => setAvatarRef(el as HTMLElement | null, n - 1)"
          >
            <div class="visor">
              <div
                class="eye"
                :ref="(el) => setEyeRef(el as HTMLElement | null, (n - 1) * 2)"
              />
              <div
                class="eye"
                :ref="(el) => setEyeRef(el as HTMLElement | null, (n - 1) * 2 + 1)"
              />
            </div>
            <div class="blush" />
          </div>
        </div>
      </div>

      <!-- 右侧：登录表单 -->
      <div class="login-panel">
        <div class="login-header">
          <h2>Welcome Love</h2>
          <p>请输入您的信息，开启梦幻之旅</p>
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="form-group">
            <label for="username">用户名</label>
            <input
              id="username"
              v-model="username"
              type="text"
              placeholder="Your Name"
              autocomplete="off"
              @focus="onUsernameFocus"
              @blur="onUsernameBlur"
            >
          </div>

          <div class="form-group">
            <label for="password">密码</label>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="••••••••"
              autocomplete="off"
              @focus="onPasswordFocus"
              @blur="onPasswordBlur"
            >
          </div>

          <div class="actions">
            <label>
              <input
                v-model="remember"
                type="checkbox"
              > 记住我
            </label>
            <a href="#">忘记密码？</a>
          </div>

          <button type="submit">立即登录</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts" name="Login">
import { onMounted, onUnmounted, ref } from 'vue'

const username = ref('')
const password = ref('')
const remember = ref(false)

const avatarRefs = ref<(HTMLElement | null)[]>([null, null, null, null])

function setAvatarRef(el: HTMLElement | null, index: number) {
  if (el) avatarRefs.value[index] = el
}

const eyeRefs = ref<(HTMLElement | null)[]>(
  Array.from({ length: 8 }, () => null)
)

function setEyeRef(el: HTMLElement | null, index: number) {
  if (el) eyeRefs.value[index] = el
}

function onMouseMove(e: MouseEvent) {
  const mouseX = e.clientX
  const mouseY = e.clientY
  const windowWidth = window.innerWidth
  const windowHeight = window.innerHeight

  const xPercent = mouseX / windowWidth - 0.5
  const yPercent = mouseY / windowHeight - 0.5

  avatarRefs.value.forEach((avatar, index) => {
    if (!avatar) return
    const rotateY = xPercent * 10 * (index % 2 === 0 ? 1 : -1)
    const rotateX = -yPercent * 8
    avatar.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`
  })

  eyeRefs.value.forEach((eye) => {
    if (!eye) return
    const moveX = xPercent * 12
    const moveY = yPercent * 6
    eye.style.transform = `translate(${moveX}px, ${moveY}px)`
  })
}

function onUsernameFocus() {
  const g1 = avatarRefs.value[0]
  const g2 = avatarRefs.value[1]
  if (g1) g1.style.transform = 'scale(1.15) rotateY(12deg)'
  if (g2) g2.style.transform = 'scale(1.15) rotateY(-12deg)'
}

function onUsernameBlur() {
  const g1 = avatarRefs.value[0]
  const g2 = avatarRefs.value[1]
  if (g1) g1.style.transform = ''
  if (g2) g2.style.transform = ''
}

function onPasswordFocus() {
  const g3 = avatarRefs.value[2]
  const g4 = avatarRefs.value[3]
  if (g3) g3.style.transform = 'scale(1.15) rotateY(12deg)'
  if (g4) g4.style.transform = 'scale(1.15) rotateY(-12deg)'
}

function onPasswordBlur() {
  const g3 = avatarRefs.value[2]
  const g4 = avatarRefs.value[3]
  if (g3) g3.style.transform = ''
  if (g4) g4.style.transform = ''
}

function handleSubmit() {
  // TODO: 接入登录逻辑
  console.log({ username: username.value, password: password.value, remember: remember.value })
}

onMounted(() => {
  document.addEventListener('mousemove', onMouseMove)
})

onUnmounted(() => {
  document.removeEventListener('mousemove', onMouseMove)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Pacifico&family=Quicksand:wght@400;500;600;700&display=swap');

.login-page {
  --bg-start: #ffd1dc;
  --bg-mid: #e0bbe4;
  --bg-end: #d291bc;
  --text-main: #5a3d5c;
  --text-dim: #8a6d8b;
  --accent-pink: #ff69b4;
  --accent-light: #ffb6c1;
  --white-glass: rgba(255, 255, 255, 0.85);
  --guard-1: #ffcce0;
  --guard-2: #e6c2ff;
  --guard-3: #ff99ac;
  --guard-4: #fff0f5;

  background: linear-gradient(135deg, var(--bg-start), var(--bg-mid), var(--bg-end));
  background-size: 200% 200%;
  animation: gradientFlow 15s ease infinite;
  color: var(--text-main);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Quicksand', sans-serif;
  overflow: hidden;
  position: relative;
  box-sizing: border-box;
}

.login-page *,
.login-page *::before,
.login-page *::after {
  box-sizing: border-box;
}

@keyframes gradientFlow {
  0% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }

  100% {
    background-position: 0% 50%;
  }
}

.decoration-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.heart,
.flower,
.cloud {
  position: absolute;
  opacity: 0.6;
}

.heart {
  color: rgba(255, 105, 180, 0.4);
  font-size: 24px;
  animation: float 8s infinite ease-in-out;
}

.flower {
  color: rgba(255, 215, 0, 0.4);
  font-size: 28px;
  animation: rotate 20s infinite linear;
}

.cloud {
  color: rgba(255, 255, 255, 0.7);
  font-size: 50px;
  animation: drift 30s infinite linear;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }

  50% {
    transform: translateY(-20px) rotate(10deg);
  }
}

@keyframes rotate {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

@keyframes drift {
  0% {
    transform: translateX(-100px);
  }

  100% {
    transform: translateX(calc(100vw + 100px));
  }
}

.container {
  position: relative;
  z-index: 10;
  display: flex;
  width: 900px;
  max-width: 95%;
  background: var(--white-glass);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border: 2px solid rgba(255, 255, 255, 0.6);
  border-radius: 30px;
  box-shadow: 0 15px 35px rgba(90, 61, 92, 0.15);
  overflow: hidden;
}

.guards-panel {
  flex: 1.2;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
  padding: 30px;
  gap: 20px;
  background: rgba(255, 255, 255, 0.3);
  border-right: 1px solid rgba(255, 255, 255, 0.5);
  position: relative;
}

.guard {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  perspective: 1000px;
  cursor: pointer;
}

.guard-avatar {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  background: #fff;
  border: 3px solid #fff;
  box-shadow: 0 8px 20px rgba(90, 61, 92, 0.1);
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  overflow: hidden;
  will-change: transform;
}

.guard-1 .guard-avatar {
  background: var(--guard-1);
  box-shadow: 0 8px 20px rgba(255, 204, 224, 0.6);
}

.guard-2 .guard-avatar {
  background: var(--guard-2);
  box-shadow: 0 8px 20px rgba(230, 194, 255, 0.6);
}

.guard-3 .guard-avatar {
  background: var(--guard-3);
  box-shadow: 0 8px 20px rgba(255, 153, 172, 0.6);
}

.guard-4 .guard-avatar {
  background: var(--guard-4);
  box-shadow: 0 8px 20px rgba(255, 240, 245, 0.6);
}

.guard:hover .guard-avatar {
  transform: scale(1.15) !important;
  z-index: 20;
  box-shadow: 0 12px 30px rgba(255, 105, 180, 0.3);
}

.visor {
  width: 65%;
  height: 22%;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 12px;
  position: relative;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 0 4px;
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow: inset 0 2px 4px rgba(90, 61, 92, 0.05);
}

.eye {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--text-main);
  position: relative;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.1s ease-out;
  will-change: transform;
}

.eye::after {
  content: '';
  position: absolute;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #fff;
  top: 20%;
  left: 20%;
  opacity: 0.9;
}

.blush {
  position: absolute;
  bottom: 18px;
  width: 8px;
  height: 5px;
  border-radius: 50%;
  background: rgba(255, 105, 180, 0.4);
  filter: blur(1px);
  animation: blinkBlush 3s infinite;
}

@keyframes blinkBlush {
  0%,
  100% {
    opacity: 0.4;
  }

  50% {
    opacity: 0.8;
  }
}

.login-panel {
  flex: 1;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  background: rgba(255, 255, 255, 0.4);
}

.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.login-header h2 {
  font-family: 'Pacifico', cursive;
  font-size: 38px;
  font-weight: 400;
  margin-bottom: 8px;
  background: linear-gradient(90deg, var(--accent-pink), var(--bg-end));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  letter-spacing: 1px;
  text-shadow: 0 2px 10px rgba(255, 105, 180, 0.2);
}

.login-header p {
  font-size: 15px;
  color: var(--text-dim);
  line-height: 1.5;
}

.form-group {
  margin-bottom: 20px;
  position: relative;
}

.form-group label {
  display: block;
  color: var(--text-main);
  font-size: 13px;
  margin-bottom: 8px;
  font-weight: 600;
  letter-spacing: 0.5px;
  margin-left: 5px;
}

.form-group input {
  width: 100%;
  padding: 14px 18px;
  background: rgba(255, 255, 255, 0.7);
  border: 2px solid #ffd1dc;
  border-radius: 15px;
  color: var(--text-main);
  font-size: 15px;
  outline: none;
  transition: all 0.3s;
  font-family: 'Quicksand', sans-serif;
}

.form-group input:focus {
  background: #fff;
  border-color: var(--accent-pink);
  box-shadow: 0 0 0 4px rgba(255, 105, 180, 0.15);
  transform: translateY(-2px);
}

.form-group input::placeholder {
  color: #c49bb8;
}

.actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  font-size: 13px;
  color: var(--text-dim);
  padding: 0 5px;
}

.actions label {
  display: flex;
  align-items: center;
  cursor: pointer;
  color: var(--text-dim);
}

.actions input[type='checkbox'] {
  margin-right: 6px;
  accent-color: var(--accent-pink);
  cursor: pointer;
  width: 16px;
  height: 16px;
}

.actions a {
  color: var(--accent-pink);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s;
}

.actions a:hover {
  color: var(--bg-end);
  text-decoration: underline;
}

button {
  width: 100%;
  padding: 16px;
  background: linear-gradient(90deg, var(--accent-pink), var(--bg-end));
  color: white;
  border: none;
  border-radius: 18px;
  font-weight: 700;
  font-size: 18px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s;
  box-shadow: 0 8px 20px rgba(255, 105, 180, 0.4);
  letter-spacing: 1px;
  font-family: 'Quicksand', sans-serif;
}

button:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 25px rgba(255, 105, 180, 0.5);
  filter: brightness(1.05);
}

button:active {
  transform: translateY(1px);
}

button::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  transition: 0.5s;
}

button:hover::after {
  left: 100%;
}

@media (max-width: 768px) {
  .container {
    flex-direction: column;
    width: 90%;
  }

  .guards-panel {
    grid-template-columns: repeat(4, 1fr);
    padding: 20px;
    border-right: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.5);
  }

  .guard-avatar {
    width: 60px;
    height: 60px;
  }

  .visor {
    width: 60%;
    height: 20%;
  }

  .eye {
    width: 8px;
    height: 8px;
  }

  .login-panel {
    padding: 30px;
  }

  .login-header h2 {
    font-size: 32px;
  }
}
</style>
