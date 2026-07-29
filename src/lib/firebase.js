/* Firebase — lazy, production-only initialisation.
   Loaded after first paint so it never touches the critical path,
   and Analytics is guarded by isSupported() so local/dev and
   unsupported browsers stay error-free. */

// jhigucasa-sandbox web app (the config supplied for this non-prod site).
// No measurementId is set on this app yet, so Analytics stays inert (the
// isSupported()/try-catch below simply no-ops). Add a measurementId here
// if/when Google Analytics is linked to this project.
export const firebaseConfig = {
  apiKey: 'AIzaSyDQ9AvcDh_bfbv2_xSqfinogOs4pc5BbBc',
  authDomain: 'jhigucasa-sandbox.firebaseapp.com',
  projectId: 'jhigucasa-sandbox',
  storageBucket: 'jhigucasa-sandbox.firebasestorage.app',
  messagingSenderId: '33358768244',
  appId: '1:33358768244:web:1fca6a789bcd49f2940921',
}

export async function initFirebase() {
  if (typeof window === 'undefined' || !import.meta.env.PROD) return
  try {
    const { initializeApp } = await import('firebase/app')
    const app = initializeApp(firebaseConfig)
    const { getAnalytics, isSupported } = await import('firebase/analytics')
    if (await isSupported()) getAnalytics(app)
  } catch {
    /* analytics is best-effort; never block the experience */
  }
}
