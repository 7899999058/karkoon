"use strict";
/* Kaarkun - Seed to Sprout notifications.
   This file is deployed as functions/index.js (firebase-deploy.sh copies it there).

   sproutNotifyOwner : a new request arrives          -> notification to the owner's phone(s)
   sproutNotifyUser  : the owner saves an answer      -> notification to the phone that asked

   Neither function reads or changes any accounts data. They read the request, look up
   notification addresses in /devices and send one message through Firebase Cloud Messaging. */

const { onDocumentCreated, onDocumentUpdated } = require("firebase-functions/v2/firestore");
const { setGlobalOptions } = require("firebase-functions/v2");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const { getMessaging } = require("firebase-admin/messaging");

initializeApp();
setGlobalOptions({ region: "asia-south1", maxInstances: 5, memory: "256MiB", timeoutSeconds: 60 });
const db = getFirestore();

/* When run inside the local Firebase emulator there is no real phone to send to,
   so the message is written to /emulatorPushLog instead. Never true once deployed. */
const EMULATED = process.env.FUNCTIONS_EMULATOR === "true";

const clip = (s, n) => { const t = String(s == null ? "" : s).replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1) + "…" : t; };

function ownerMessage(id, d) {
  return { notification: { title: "New Seed to Sprout request", body: clip(d.name, 40) + ": " + clip(d.idea, 110) },
           data: { kind: "sprout-new", id: String(id) } };
}
function userMessage(id, d) {
  return { notification: { title: "Your Seed to Sprout answer is ready", body: "Open Kaarkun to read it: " + clip(d.idea, 80) },
           data: { kind: "sprout-answer", id: String(id) } };
}

async function addressesOf(uids) {
  const out = [];
  for (const uid of uids) {
    const snap = await db.doc("devices/" + uid).get();
    const list = snap.exists ? snap.get("tokens") : null;
    if (Array.isArray(list)) for (const token of list) if (typeof token === "string" && token) out.push({ uid, token });
  }
  return out;
}

async function send(targets, msg) {
  if (!targets.length) return { sent: 0, failed: 0 };
  const tokens = targets.map(t => t.token);
  if (EMULATED) {
    await db.collection("emulatorPushLog").add({ tokens, notification: msg.notification, data: msg.data, at: FieldValue.serverTimestamp() });
    return { sent: tokens.length, failed: 0 };
  }
  const res = await getMessaging().sendEachForMulticast({ tokens, notification: msg.notification, data: msg.data, android: { priority: "high" } });
  // An address that Firebase reports as gone (app removed, phone reset) is dropped so it is not tried again.
  const gone = ["messaging/registration-token-not-registered", "messaging/invalid-registration-token"];
  for (let i = 0; i < res.responses.length; i++) {
    const r = res.responses[i];
    if (!r.success && r.error && gone.includes(r.error.code)) {
      await db.doc("devices/" + targets[i].uid).update({ tokens: FieldValue.arrayRemove(targets[i].token) }).catch(() => {});
    }
  }
  return { sent: res.successCount, failed: res.failureCount };
}

exports.sproutNotifyOwner = onDocumentCreated("sproutRequests/{id}", async (event) => {
  if (!event.data) return;
  const d = event.data.data() || {};
  const owners = await db.collection("admins").get();
  const r = await send(await addressesOf(owners.docs.map(o => o.id)), ownerMessage(event.params.id, d));
  console.log("sprout request " + event.params.id + ": owner notified, sent " + r.sent + ", failed " + r.failed);
});

exports.sproutNotifyUser = onDocumentUpdated("sproutRequests/{id}", async (event) => {
  if (!event.data) return;
  const before = event.data.before.data() || {}, after = event.data.after.data() || {};
  if (after.status !== "answered" || !after.answer) return;
  if (before.status === "answered" && before.answer === after.answer) return; // nothing new to tell
  const r = await send(await addressesOf([String(after.uid || "")].filter(Boolean)), userMessage(event.params.id, after));
  console.log("sprout request " + event.params.id + ": user notified, sent " + r.sent + ", failed " + r.failed);
});
