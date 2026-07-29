/* Booking requests — written straight to Firestore in the jhigucasa-sandbox
   project (Blaze). A Cloud Function (functions/index.js) picks up each new
   document and emails it to brand.enquiryTo as a table. No third-party relay.

   This uses a *named* Firebase app ("bookings") so it never collides with the
   analytics app initialised in lib/firebase.js against the hosting project. */

import { initializeApp, getApp, getApps } from 'firebase/app'
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore'

// NON-PROD sandbox project. Public web config — safe to ship; access is
// governed by Firestore rules (create-only on `bookings`, no reads).
const bookingConfig = {
  apiKey: 'AIzaSyDQ9AvcDh_bfbv2_xSqfinogOs4pc5BbBc',
  authDomain: 'jhigucasa-sandbox.firebaseapp.com',
  projectId: 'jhigucasa-sandbox',
  storageBucket: 'jhigucasa-sandbox.firebasestorage.app',
  messagingSenderId: '33358768244',
  appId: '1:33358768244:web:1fca6a789bcd49f2940921',
}

let _db
function db() {
  if (_db) return _db
  const app = getApps().some((a) => a.name === 'bookings')
    ? getApp('bookings')
    : initializeApp(bookingConfig, 'bookings')
  _db = getFirestore(app)
  return _db
}

/* Save one booking request. Resolves with the new document id, throws on
   failure so the form can fall back to WhatsApp / email. */
export async function submitBooking(data) {
  const ref = await addDoc(collection(db(), 'bookings'), {
    ...data,
    createdAt: serverTimestamp(),
    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
  })
  return ref.id
}
