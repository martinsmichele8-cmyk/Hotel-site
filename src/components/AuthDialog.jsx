import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";

const labels = {
  PT: {
    title: "Bem-vindo à Alvora",
    description: "Entre na sua conta ou cadastre-se para continuar.",
    signIn: "Entrar",
    signUp: "Criar conta",
    name: "Seu nome",
    email: "E-mail",
    password: "Senha",
    submitSignIn: "Entrar com e-mail",
    submitSignUp: "Criar minha conta",
    google: "Continuar com Google",
    close: "Fechar",
    loading: "Aguarde...",
    separator: "ou",
  },
  EN: {
    title: "Welcome to Alvora",
    description: "Sign in or create an account to continue.",
    signIn: "Sign in",
    signUp: "Create account",
    name: "Your name",
    email: "Email",
    password: "Password",
    submitSignIn: "Sign in with email",
    submitSignUp: "Create my account",
    google: "Continue with Google",
    close: "Close",
    loading: "Please wait...",
    separator: "or",
  },
  ES: {
    title: "Te damos la bienvenida a Alvora",
    description: "Inicia sesión o crea una cuenta para continuar.",
    signIn: "Entrar",
    signUp: "Crear cuenta",
    name: "Tu nombre",
    email: "Correo electrónico",
    password: "Contraseña",
    submitSignIn: "Entrar con correo",
    submitSignUp: "Crear mi cuenta",
    google: "Continuar con Google",
    close: "Cerrar",
    loading: "Espera...",
    separator: "o",
  },
  FR: {
    title: "Bienvenue chez Alvora",
    description: "Connectez-vous ou créez un compte pour continuer.",
    signIn: "Connexion",
    signUp: "Créer un compte",
    name: "Votre nom",
    email: "E-mail",
    password: "Mot de passe",
    submitSignIn: "Connexion par e-mail",
    submitSignUp: "Créer mon compte",
    google: "Continuer avec Google",
    close: "Fermer",
    loading: "Veuillez patienter...",
    separator: "ou",
  },
};

const authErrorMessages = {
  "auth/popup-closed-by-user": "A janela de login foi fechada antes de concluir. Você pode tentar novamente.",
  "auth/unauthorized-domain": "Este domínio não está autorizado no Firebase. Adicione o endereço do site em Authentication > Settings > Authorized domains.",
  "auth/popup-blocked": "O navegador bloqueou a janela de login. Permita pop-ups para este site e tente novamente.",
  "auth/cancelled-popup-request": "Já existe uma janela de login aberta. Conclua ou feche-a antes de tentar novamente.",
  "auth/operation-not-allowed": "Este método de acesso ainda não foi ativado no Firebase Authentication.",
  "auth/network-request-failed": "Não foi possível conectar. Verifique sua internet e tente novamente.",
  "auth/email-already-in-use": "Este e-mail já possui uma conta. Entre ou use outro endereço.",
  "auth/invalid-email": "Confira o formato do endereço de e-mail.",
  "auth/weak-password": "Escolha uma senha com pelo menos 6 caracteres.",
  "auth/invalid-credential": "E-mail ou senha incorretos. Confira os dados e tente novamente.",
  "auth/user-not-found": "E-mail ou senha incorretos. Confira os dados e tente novamente.",
  "auth/wrong-password": "E-mail ou senha incorretos. Confira os dados e tente novamente.",
  "auth/too-many-requests": "Muitas tentativas. Aguarde um pouco antes de tentar novamente.",
};

export default function AuthDialog({ language, onClose, onMessage }) {
  const [mode, setMode] = useState("signIn");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const t = labels[language] || labels.PT;

  function showFirebaseError(authError) {
    setError(authErrorMessages[authError.code] || "Não foi possível acessar sua conta. Tente novamente.");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!auth) {
      setError("O cadastro ainda não está configurado. Configure as variáveis VITE_FIREBASE no ambiente do site.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      if (mode === "signUp") {
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        try {
          await updateProfile(credential.user, { displayName: name.trim() });
        } catch {
          onMessage("Sua conta foi criada, mas não foi possível salvar seu nome. Você pode alterá-lo depois.");
        }
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
      onClose();
    } catch (authError) {
      showFirebaseError(authError);
      setLoading(false);
    }
  }

  async function signInWithGoogle() {
    if (!auth) {
      setError("O login com Google ainda não está configurado. Configure as variáveis VITE_FIREBASE no ambiente do site.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      await signInWithPopup(auth, googleProvider);
      onClose();
    } catch (authError) {
      showFirebaseError(authError);
      setLoading(false);
    }
  }

  function changeMode(nextMode) {
    setMode(nextMode);
    setError("");
  }

  return (
    <div className="dialog-backdrop auth-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !loading) onClose();
    }}>
      <section className="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="auth-dialog-title">
        <button className="dialog-close" type="button" onClick={onClose} aria-label={t.close} disabled={loading}>
          <span aria-hidden="true">×</span>
        </button>
        <span className="eyebrow">ALVORA COLLECTION</span>
        <h2 id="auth-dialog-title">{t.title}</h2>
        <p>{t.description}</p>
        <div className="auth-mode-tabs" role="tablist" aria-label={t.title}>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "signIn"}
            className={mode === "signIn" ? "is-active" : ""}
            onClick={() => changeMode("signIn")}
          >
            {t.signIn}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "signUp"}
            className={mode === "signUp" ? "is-active" : ""}
            onClick={() => changeMode("signUp")}
          >
            {t.signUp}
          </button>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "signUp" && (
            <label>
              <span>{t.name}</span>
              <input
                type="text"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                maxLength={80}
              />
            </label>
          )}
          <label>
            <span>{t.email}</span>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            <span>{t.password}</span>
            <input
              type="password"
              autoComplete={mode === "signUp" ? "new-password" : "current-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
            />
          </label>
          <button className="auth-submit-button" type="submit" disabled={loading}>
            {loading ? t.loading : mode === "signUp" ? t.submitSignUp : t.submitSignIn}
          </button>
        </form>
        <div className="auth-divider"><span>{t.separator}</span></div>
        <button className="auth-google-button" type="button" onClick={signInWithGoogle} disabled={loading}>
          <span className="auth-google-mark" aria-hidden="true">G</span>
          {loading ? t.loading : t.google}
        </button>
        {error && <p className="auth-error" role="alert">{error}</p>}
      </section>
    </div>
  );
}
