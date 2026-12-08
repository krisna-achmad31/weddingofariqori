// Firebase web configuration is public. Firestore Rules control database access.
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBaSZz6MFiVOVtHvFV75zDeMXMOuuXn0Lo",
  authDomain: "ari-qoir-wedding.firebaseapp.com",
  projectId: "ari-qoir-wedding",
  appId: "1:975553146621:web:9fd77459672de6a02dd894"
};

let firebaseClient;
function getRsvpClient() {
  if (!firebaseClient) {
    firebaseClient = Promise.all([
      import("https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore-lite.js")
    ]).then(([appSdk, firestore]) => ({
      firestore,
      db: firestore.getFirestore(appSdk.initializeApp(FIREBASE_CONFIG))
    })).catch((error) => {
      firebaseClient = null;
      throw error;
    });
  }
  return firebaseClient;
}

window.weddingRsvp = {
  async list() {
    const { db, firestore: sdk } = await getRsvpClient();
    const snapshot = await sdk.getDocs(sdk.query(
      sdk.collection(db, "rsvp"), sdk.orderBy("createdAt", "desc"), sdk.limit(50)
    ));
    return snapshot.docs.map((document) => ({ id: document.id, ...document.data() }));
  },
  async send({ nama, ucapan, kehadiran }) {
    const { db, firestore: sdk } = await getRsvpClient();
    return sdk.addDoc(sdk.collection(db, "rsvp"), {
      nama, ucapan, kehadiran, createdAt: sdk.serverTimestamp()
    });
  }
};
