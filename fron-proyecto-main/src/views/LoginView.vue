<!-- src/views/LoginView.vue -->
<template>
    <div class="login-bg">
      <div class="login-card">
        <!-- Logo en círculo blanco -->
        <div class="logo-wrap">
          <div class="circle-bg">
            <img src="@/assets/logo.png" alt="Logo institución" />
          </div>
        </div>
  
        <h2 class="school">ESCOM 44</h2>
        <h3 class="title">Acceso a Intranet</h3>
  
        <!-- Modo actual -->
        <!--<p class="mode-badge" :class="useBackend ? 'mode-back' : 'mode-local'">
          {{ useBackend ? 'Conectado al Backend' : 'Demo Local' }}
        </p>-->
  
        <!-- Error -->
        <p v-if="error" class="error-banner">{{ error }}</p>
  
        <form @submit.prevent="onSubmit" novalidate>
          <!-- Usuario -->
          <div class="input-group" :class="{ invalid: submitted && !username }">
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor"
                d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-4.33 0-8 2.17-8 5v1h16v-1c0-2.83-3.67-5-8-5z" />
            </svg>
            <input
              ref="userInput"
              type="text"
              v-model.trim="username"
              autocomplete="username"
              placeholder="Usuario (email)"
              aria-label="Usuario"
            />
          </div>
          <p v-if="submitted && !username" class="error-msg">Ingresá tu usuario.</p>
  
          <!-- Contraseña -->
          <div class="input-group" :class="{ invalid: submitted && !password }">
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor"
                d="M12 7a3 3 0 0 1 3 3v2h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h1v-2a3 3 0 0 1 3-3Z" />
            </svg>
  
            <input
              :type="showPass ? 'text' : 'password'"
              v-model="password"
              autocomplete="current-password"
              placeholder="Contraseña"
              aria-label="Contraseña"
              @keydown.enter.prevent="onSubmit"
            />
  
            <!-- Ojito -->
            <button
              type="button"
              class="eye"
              :aria-label="showPass ? 'Ocultar contraseña' : 'Mostrar contraseña'"
              @click="showPass = !showPass"
            >
              <svg v-if="!showPass" viewBox="0 0 24 24" class="eye-ico">
                <path fill="currentColor"
                  d="M12 5c-7 0-10 7-10 7s3 7 10 7 10-7 10-7-3-7-10-7zm0 12a5 5 0 1 1 .001-10.001A5 5 0 0 1 12 17zm0-8a3 3 0 1 0 .001 6.001A3 3 0 0 0 12 9z" />
              </svg>
              <svg v-else viewBox="0 0 24 24" class="eye-ico">
                <path fill="currentColor"
                  d="M2 5.27 3.28 4l17.45 17.45-1.27 1.27-2.4-2.4A11.67 11.67 0 0 1 12 19c-7 0-10-7-10-7a18.36 18.36 0 0 1 4.08-5.22L2 5.27zM12 7a5 5 0 0 1 5 5c0 .66-.13 1.29-.37 1.87l-6.5-6.5c.58-.24 1.21-.37 1.87-.37Zm0 10a5 5 0 0 1-5-5c0-.66.13-1.29.37-1.87l6.5 6.5c-.58.24-1.21.37-1.87.37Z" />
              </svg>
            </button>
          </div>
          <p v-if="submitted && !password" class="error-msg">Ingresá tu contraseña.</p>
  
          <!-- Opciones -->
          <div class="options">
            <label class="remember">
              <input type="checkbox" v-model="remember" />
              Recordar usuario
            </label>
            <a href="#" @click.prevent>¿Olvidaste tu contraseña?</a>
          </div>
  
          <!-- Hint modo local -->
          <p v-if="!useBackend" class="demo-hint">
    
          </p>
  
          <button class="submit" type="submit" :disabled="loading">
            <span v-if="!loading">INGRESAR</span>
            <span v-else class="spinner"></span>
          </button>
        </form>
      </div>
    </div>
  </template>
  
  <script>
  import { mapActions, mapGetters } from 'vuex'
  
  export default {
    name: 'LoginView',
    data: () => ({
      username: '',
      password: '',
      remember: false,
      showPass: false,
      submitted: false,
      loading: false,
      error: null,
    }),
    computed: {
      ...mapGetters(['isAuthenticated', 'role']),
      useBackend() {
        return this.$store.state.useBackend === true
      },
    },
    mounted() {
      const saved = localStorage.getItem('remember_username')
      if (saved) {
        this.username = saved
        this.remember = true
      }
      this.$nextTick(() => this.$refs.userInput?.focus())
    },
    methods: {
      ...mapActions(['login']),
      async onSubmit() {
        this.submitted = true
        this.error = null
        if (!this.username || !this.password) return
  
        if (this.remember) localStorage.setItem('remember_username', this.username)
        else localStorage.removeItem('remember_username')
  
        try {
          this.loading = true
          await this.login({ email: this.username, password: this.password })
  
          const pending = this.$route.query.redirect
          if (pending) return this.$router.push(pending)
  
          const r = this.$store.getters.role
          if (r === 'admin')    return this.$router.push('/admin')
          if (r === 'profesor') return this.$router.push('/profesor')
          if (r === 'alumno')   return this.$router.push('/alumno')
          return this.$router.push('/')
        } catch (e) {
          this.error = e?.response?.data?.message || e?.message || 'No se pudo iniciar sesión'
        } finally {
          this.loading = false
        }
      },
    },
  }
  </script>
  
  <style scoped>
  :root{
    --bg1:#0f2c47;
    --bg2:#1a3d5c;
    --card:#0f2c44;
    --input:#1e3a5a;
    --input-focus:#243d5c;
    --text:#e8f2ff;
    --muted:#b0c7dd;
    --primary1:#2a547f;
    --primary2:#4da3ff;
  }
  .login-bg{
    min-height:100vh;
    display:flex; align-items:center; justify-content:center;
    padding:24px;
    background: radial-gradient(1100px 700px at 50% -10%, #1f3e5a 0%, transparent 60%),
                linear-gradient(135deg,var(--bg1),var(--bg2));
  }
  .login-card{
    width:100%; max-width:480px;
    background:rgba(10,30,50,.96);
    border-radius:14px;
    padding:2rem 2rem 1.6rem;
    text-align:center;
    color:var(--text);
    box-shadow: 0 18px 60px rgba(0,0,0,.45);
    animation: cardIn .55s ease both;
  }
  @keyframes cardIn{ from{opacity:0; transform:translateY(20px)} to{opacity:1; transform:translateY(0)} }
  .logo-wrap{margin-top:.2rem;margin-bottom:.8rem}
  .circle-bg{
    width:150px; height:150px; background:#fff; border-radius:50%;
    margin:0 auto; display:flex; align-items:center; justify-content:center;
    box-shadow:0 0 25px rgba(255,255,255,.85);
  }
  .circle-bg img{ width:85%; height:85%; object-fit:contain }
  .school{font-size:.95rem; color:var(--muted); margin:.2rem 0; color: #ffffff;}
  .title{font-size:1.05rem; font-weight:800; margin:0 0 1.2rem; color: #ffffff;}
  .mode-badge{
    display:inline-block; font-size:.78rem; padding:.25rem .6rem; border-radius:999px; margin-bottom:.6rem; user-select:none;
  }
  .mode-local{ background:rgba(77,163,255,.12); color:#9fd1ff; border:1px solid rgba(77,163,255,.35) }
  .mode-back{  background:rgba(34,197,94,.12); color:#86efac; border:1px solid rgba(34,197,94,.35) }
  .error-banner{
    background:rgba(220,38,38,.16);
    border:1px solid rgba(220,38,38,.35);
    color:#ffd6d6; font-size:.86rem; padding:.5rem .7rem; border-radius:10px; margin-bottom:.8rem;
  }
  .input-group{
    display:flex; align-items:center; gap:10px; background:var(--input);
    border-radius:10px; padding:.65rem .9rem; margin-bottom:.65rem;
    box-shadow: inset 0 3px 7px rgba(0,0,0,.35); transition: background .2s, box-shadow .2s;
  }
  .input-group:focus-within{
    background:var(--input-focus);
    box-shadow: inset 0 3px 8px rgba(0,0,0,.38), 0 0 0 3px rgba(77,163,255,.22);
  }
  .input-group.invalid{
    box-shadow: inset 0 3px 8px rgba(0,0,0,.38), 0 0 0 3px rgba(220,38,38,.28);
  }
  .icon{width:18px;height:18px;color:#c1d6f2;flex:0 0 auto}
  .input-group input{
    flex:1; background:transparent; border:0; outline:0; color:#fff; font-size:.95rem;
  }
  .input-group input::placeholder{color:#c1d6f2}
  .eye{border:0;background:transparent;color:#c1d6f2;cursor:pointer;padding:2px 4px;border-radius:8px}
  .eye:hover{color:#e6f2ff}
  .eye-ico{width:18px;height:18px;display:block}
  .error-msg{ color:#ffd6d6;font-size:.78rem; text-align:left; margin:-2px 2px .56rem }
  .options{ display:flex; align-items:center; justify-content:space-between; margin:.2rem 0 1rem; font-size:.85rem; color:var(--muted) }
  .remember{display:flex; gap:.45rem; align-items:center; cursor:pointer; color:#fff;}
  .options a{color:#7fc0ff; text-decoration:none}
  .options a:hover{text-decoration:underline}
  .demo-hint{ color:#9fc7ff;font-size:.82rem;margin:.2rem 0 1rem }
  .submit{
    width:100%; border:0; border-radius:10px; padding:.9rem; font-weight:800; letter-spacing:.18em;
    color:#fff; cursor:pointer; background:linear-gradient(90deg,var(--primary1),var(--primary2));
    transition:.25s; box-shadow:0 8px 16px rgba(45,120,200,.25);
  }
  .submit:hover{ filter:brightness(1.06); box-shadow:0 0 18px rgba(77,163,255,.6) }
  .submit:active{transform:scale(.985)}
  .submit:disabled{opacity:.75; cursor:not-allowed}
  .spinner{
    display:inline-block; width:18px; height:18px; border:2px solid rgba(255,255,255,.55);
    border-top-color:#fff; border-radius:50%; animation:spin .7s linear infinite;
  }
  @keyframes spin{to{transform:rotate(360deg)}}
  @media (max-width:480px){
    .login-card{padding:1.6rem}
    .circle-bg{width:130px;height:130px}
  }
  </style>
  